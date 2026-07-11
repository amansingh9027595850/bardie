<?php
define('ADMIN_USERNAME', 'glamview_ops');
define('ADMIN_PASS_HASH', '$2b$12$psg7CUXGCvoPDoQ2OI0RmeFmB7AXznoILW/kqeVA.8zYV81WtkPj6');
define('DB_PATH',         __DIR__ . '/../data/inquiries.db');
define('MAX_LOGIN_TRIES', 3);
define('LOCKOUT_SECONDS', 900);
define('PER_PAGE',        20);
define('SESSION_TIMEOUT', 3600);

session_name('priara_admin');
session_start();

function isLocked(): bool {
    if (!isset($_SESSION['lock_until'])) return false;
    if (time() < $_SESSION['lock_until']) return true;
    unset($_SESSION['lock_until'], $_SESSION['login_attempts']);
    return false;
}

function isLoggedIn(): bool {
    if (!isset($_SESSION['authed_at'])) return false;
    if (time() - $_SESSION['authed_at'] > SESSION_TIMEOUT) {
        session_destroy();
        return false;
    }
    return (bool)($_SESSION['authenticated'] ?? false);
}

function getDb(): PDO {
    if (!file_exists(DB_PATH)) {
        http_response_code(503);
        die('<p style="font-family:sans-serif;color:#c00">No database yet. Submit a form first.</p>');
    }
    $pdo = new PDO('sqlite:' . DB_PATH);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    return $pdo;
}

function csrf(): string {
    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf'];
}

function verifyCsrf(string $token): bool {
    return hash_equals($_SESSION['csrf'] ?? '', $token);
}

$action = $_GET['action'] ?? '';
$error  = '';

if ($action === 'logout' && verifyCsrf($_GET['t'] ?? '')) {
    session_destroy();
    header('Location: admin.php');
    exit();
}

if ($action === 'export' && isLoggedIn()) {
    $pdo  = getDb();
    $rows = $pdo->query("SELECT * FROM inquiries ORDER BY id DESC")->fetchAll(PDO::FETCH_ASSOC);
    header('Content-Type: text/csv; charset=UTF-8');
    header('Content-Disposition: attachment; filename="inquiries_' . date('Ymd_His') . '.csv"');
    $out = fopen('php://output', 'w');
    fputcsv($out, ['ID','Name','Phone','Email','Service','Preferred Time','Message','Mail Sent','Created At']);
    foreach ($rows as $r) {
        fputcsv($out, [
            $r['id'], $r['name'], $r['phone'], $r['email'] ?: '',
            $r['service'] ?: '', $r['preferred_time'] ?: '',
            $r['message'] ?: '', $r['mail_sent'] ? 'Yes' : 'No', $r['created_at'],
        ]);
    }
    fclose($out);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && !isLoggedIn()) {
    if (!verifyCsrf($_POST['csrf'] ?? '')) {
        $error = 'Invalid request. Please try again.';
    } elseif (isLocked()) {
        $remaining = ceil(($_SESSION['lock_until'] - time()) / 60);
        $error = "Too many failed attempts. Try again in {$remaining} minute(s).";
    } else {
        $u = trim($_POST['username'] ?? '');
        $p = trim($_POST['password'] ?? '');
        if ($u === ADMIN_USERNAME && password_verify($p, ADMIN_PASS_HASH)) {
            session_regenerate_id(true);
            $_SESSION['authenticated'] = true;
            $_SESSION['authed_at']     = time();
            unset($_SESSION['login_attempts'], $_SESSION['lock_until']);
            header('Location: admin.php');
            exit();
        } else {
            $_SESSION['login_attempts'] = ($_SESSION['login_attempts'] ?? 0) + 1;
            if ($_SESSION['login_attempts'] >= MAX_LOGIN_TRIES) {
                $_SESSION['lock_until'] = time() + LOCKOUT_SECONDS;
                $error = 'Account locked for 15 minutes due to too many failed attempts.';
            } else {
                $left  = MAX_LOGIN_TRIES - $_SESSION['login_attempts'];
                $error = "Invalid credentials. {$left} attempt(s) remaining.";
            }
        }
    }
}

$csrfToken = csrf();
$inquiries = [];
$total     = 0;
$page      = max(1, (int)($_GET['page'] ?? 1));
$search    = trim($_GET['q'] ?? '');

if (isLoggedIn()) {
    $pdo   = getDb();
    $where = '';
    $bind  = [];
    if ($search !== '') {
        $where      = "WHERE name LIKE :q OR phone LIKE :q OR email LIKE :q OR service LIKE :q";
        $bind[':q'] = '%' . $search . '%';
    }
    $countStmt = $pdo->prepare("SELECT COUNT(*) FROM inquiries {$where}");
    $countStmt->execute($bind);
    $total  = (int)$countStmt->fetchColumn();
    $offset = ($page - 1) * PER_PAGE;
    $stmt   = $pdo->prepare("SELECT * FROM inquiries {$where} ORDER BY id DESC LIMIT :limit OFFSET :offset");
    foreach ($bind as $k => $v) $stmt->bindValue($k, $v);
    $stmt->bindValue(':limit',  PER_PAGE, PDO::PARAM_INT);
    $stmt->bindValue(':offset', $offset,  PDO::PARAM_INT);
    $stmt->execute();
    $inquiries = $stmt->fetchAll(PDO::FETCH_ASSOC);
}

$pages = max(1, (int)ceil($total / PER_PAGE));
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>PRIARA SCHOOL OF BEAUTY AND SALON — Admin</title>
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --pink:    #e91e8c;
    --bg:      #0f0a0e;
    --surface: #1a1118;
    --surface2:#231728;
    --border:  #2e1e2b;
    --text:    #f3e8f0;
    --muted:   #9b7a92;
    --green:   #22c55e;
    --red:     #ef4444;
    --radius:  12px;
    --font:    'Inter', system-ui, sans-serif;
  }

  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

  body { font-family: var(--font); background: var(--bg); color: var(--text); min-height: 100vh; }

  .login-wrap {
    display: flex; align-items: center; justify-content: center; min-height: 100vh;
    background: var(--bg);
  }
  .login-card {
    width: 100%; max-width: 400px;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 16px; padding: 2.5rem 2rem;
  }
  .login-logo { text-align: center; margin-bottom: 2rem; }
  .login-logo h1 { font-size: 1.3rem; font-weight: 700; color: var(--pink); margin-top: .5rem; }
  .login-logo p  { font-size: .8rem; color: var(--muted); margin-top: .25rem; }

  .field { margin-bottom: 1.1rem; }
  .field label {
    display: block; font-size: .75rem; font-weight: 600;
    color: var(--muted); margin-bottom: .4rem; text-transform: uppercase; letter-spacing: .05em;
  }
  .field input {
    width: 100%; padding: .7rem 1rem;
    background: var(--surface2); border: 1px solid var(--border);
    border-radius: 8px; color: var(--text); font-size: .92rem; font-family: var(--font);
    outline: none; transition: border-color .2s;
  }
  .field input:focus { border-color: var(--pink); }

  .btn-primary {
    width: 100%; padding: .75rem;
    background: var(--pink); border: none; border-radius: 8px;
    color: #fff; font-size: .95rem; font-weight: 600;
    cursor: pointer; font-family: var(--font);
    transition: opacity .2s;
  }
  .btn-primary:hover { opacity: .88; }

  .alert-error {
    background: rgba(239,68,68,.1); border: 1px solid rgba(239,68,68,.25);
    border-radius: 8px; padding: .6rem 1rem;
    color: #fca5a5; font-size: .85rem; margin-bottom: 1.2rem;
  }

  .topbar {
    display: flex; align-items: center; justify-content: space-between;
    padding: .9rem 2rem; background: var(--surface);
    border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 10;
  }
  .topbar-brand { display: flex; align-items: center; gap: .6rem; }
  .topbar-brand span { font-size: 1rem; font-weight: 700; color: var(--pink); }
  .topbar-actions { display: flex; gap: .6rem; }

  .btn-sm {
    padding: .4rem .85rem; border-radius: 7px; font-size: .82rem; font-weight: 600;
    cursor: pointer; font-family: var(--font); border: 1px solid var(--border);
    text-decoration: none; display: inline-flex; align-items: center; gap: .35rem;
    transition: opacity .15s;
  }
  .btn-sm:hover { opacity: .8; }
  .btn-export { background: var(--surface2); color: var(--text); }
  .btn-logout  { background: rgba(239,68,68,.1); color: #fca5a5; border-color: rgba(239,68,68,.2); }

  .main { padding: 2rem; max-width: 1400px; margin: 0 auto; }

  .stats-row { display: flex; gap: 1rem; margin-bottom: 2rem; flex-wrap: wrap; }
  .stat-card {
    flex: 1; min-width: 140px;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius); padding: 1.1rem 1.4rem;
  }
  .stat-label { font-size: .73rem; color: var(--muted); text-transform: uppercase; letter-spacing: .06em; }
  .stat-value { font-size: 2rem; font-weight: 700; margin-top: .25rem; }
  .stat-value.pink  { color: var(--pink); }
  .stat-value.green { color: var(--green); }
  .stat-value.red   { color: var(--red); }

  .toolbar { display: flex; gap: .75rem; margin-bottom: 1.2rem; }
  .search-wrap { position: relative; flex: 1; max-width: 500px; }
  .search-wrap svg { position: absolute; left: .75rem; top: 50%; transform: translateY(-50%); color: var(--muted); width: 15px; height: 15px; }
  .search-wrap input {
    width: 100%; padding: .6rem 1rem .6rem 2.2rem;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 8px; color: var(--text); font-family: var(--font);
    font-size: .88rem; outline: none; transition: border-color .2s;
  }
  .search-wrap input:focus { border-color: var(--pink); }
  .search-wrap form { margin: 0; }

  .table-wrap {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius); overflow: hidden;
  }
  table { width: 100%; border-collapse: collapse; font-size: .86rem; }
  thead tr { background: var(--surface2); }
  thead th {
    padding: .85rem 1rem; text-align: left;
    font-size: .72rem; font-weight: 600; color: var(--muted);
    text-transform: uppercase; letter-spacing: .06em;
    border-bottom: 1px solid var(--border); white-space: nowrap;
  }
  tbody tr { border-bottom: 1px solid var(--border); transition: background .12s; }
  tbody tr:last-child { border-bottom: none; }
  tbody tr:hover { background: rgba(233,30,140,.04); }
  td { padding: .7rem 1rem; vertical-align: top; }
  td.nowrap { white-space: nowrap; }

  .badge {
    display: inline-flex; align-items: center; gap: .3rem;
    padding: .2rem .55rem; border-radius: 999px; font-size: .72rem; font-weight: 600;
  }
  .badge-green { background: rgba(34,197,94,.12); color: #4ade80; border: 1px solid rgba(34,197,94,.2); }
  .badge-red   { background: rgba(239,68,68,.12); color: #fca5a5; border: 1px solid rgba(239,68,68,.2); }
  .badge-dot   { width: 5px; height: 5px; border-radius: 50%; background: currentColor; }

  .message-cell { max-width: 240px; }
  .message-cell p { white-space: pre-wrap; word-break: break-word; color: var(--muted); font-size: .81rem; }
  .id-cell { color: var(--muted); font-variant-numeric: tabular-nums; }

  .pagination {
    display: flex; align-items: center; justify-content: space-between;
    padding: .9rem 1.25rem; border-top: 1px solid var(--border); flex-wrap: wrap; gap: .5rem;
  }
  .pagination-info { font-size: .8rem; color: var(--muted); }
  .pagination-btns { display: flex; gap: .35rem; }
  .pag-btn {
    padding: .32rem .7rem; border-radius: 6px; font-size: .81rem; font-weight: 500;
    background: var(--surface2); color: var(--text); border: 1px solid var(--border);
    text-decoration: none; transition: border-color .12s;
  }
  .pag-btn:hover { border-color: var(--pink); }
  .pag-btn.active   { background: var(--pink); border-color: var(--pink); color: #fff; }
  .pag-btn.disabled { opacity: .3; pointer-events: none; }

  .empty { text-align: center; padding: 3rem; color: var(--muted); }
</style>
</head>
<body>

<?php if (!isLoggedIn()): ?>
<div class="login-wrap">
  <div class="login-card">
    <div class="login-logo">
      <h1>PRIARA SCHOOL OF BEAUTY AND SALON</h1>
      <p>Inquiry Admin</p>
    </div>
    <?php if ($error): ?>
      <div class="alert-error"><?= htmlspecialchars($error) ?></div>
    <?php endif; ?>
    <form method="POST" action="admin.php" autocomplete="off">
      <input type="hidden" name="csrf" value="<?= $csrfToken ?>">
      <div class="field">
        <label>Username</label>
        <input type="text" name="username" id="username" autocomplete="off" required autofocus>
      </div>
      <div class="field">
        <label>Password</label>
        <input type="password" name="password" id="password" autocomplete="new-password" required>
      </div>
      <button type="submit" class="btn-primary">Sign In</button>
    </form>
  </div>
</div>

<?php else: ?>

<?php
$pdo      = getDb();
$allRes   = $pdo->query("SELECT COUNT(*) as total, SUM(mail_sent) as sent FROM inquiries")->fetch(PDO::FETCH_ASSOC);
$totalAll = (int)($allRes['total'] ?? 0);
$sentAll  = (int)($allRes['sent']  ?? 0);
$failAll  = $totalAll - $sentAll;
$searchQ  = urlencode($search);
?>

<header class="topbar">
  <div class="topbar-brand">
    <span>Inquiry Dashboard</span>
  </div>
  <div class="topbar-actions">
    <a href="admin.php?action=export&t=<?= $csrfToken ?>" class="btn-sm btn-export">
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
      Export CSV
    </a>
    <a href="admin.php?action=logout&t=<?= $csrfToken ?>" class="btn-sm btn-logout">
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
      Logout
    </a>
  </div>
</header>

<main class="main">
  <div class="stats-row">
    <div class="stat-card">
      <div class="stat-label">Total</div>
      <div class="stat-value pink"><?= $totalAll ?></div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Sent</div>
      <div class="stat-value green"><?= $sentAll ?></div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Failed</div>
      <div class="stat-value red"><?= $failAll ?></div>
    </div>
  </div>

  <div class="toolbar">
    <div class="search-wrap">
      <form method="GET" action="admin.php">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input type="text" name="q" placeholder="Search name, phone, email, service…" value="<?= htmlspecialchars($search) ?>">
      </form>
    </div>
  </div>

  <div class="table-wrap">
    <?php if (empty($inquiries)): ?>
      <div class="empty">
        <p><?= $search ? 'No results.' : 'No inquiries yet.' ?></p>
      </div>
    <?php else: ?>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Service</th>
            <th>Preferred Time</th>
            <th>Message</th>
            <th>Mail</th>
            <th>Received</th>
          </tr>
        </thead>
        <tbody>
          <?php foreach ($inquiries as $row): ?>
          <tr>
            <td class="id-cell nowrap">#<?= $row['id'] ?></td>
            <td class="nowrap"><strong><?= htmlspecialchars($row['name']) ?></strong></td>
            <td class="nowrap"><?= htmlspecialchars($row['phone']) ?></td>
            <td class="nowrap"><?= $row['email'] ? htmlspecialchars($row['email']) : '<span style="color:var(--muted)">—</span>' ?></td>
            <td class="nowrap"><?= $row['service'] ? htmlspecialchars($row['service']) : '<span style="color:var(--muted)">—</span>' ?></td>
            <td class="nowrap"><?= $row['preferred_time'] ? htmlspecialchars($row['preferred_time']) : '<span style="color:var(--muted)">—</span>' ?></td>
            <td class="message-cell"><p><?= $row['message'] ? htmlspecialchars($row['message']) : '<span style="color:var(--muted)">—</span>' ?></p></td>
            <td class="nowrap">
              <?php if ($row['mail_sent']): ?>
                <span class="badge badge-green"><span class="badge-dot"></span>Sent</span>
              <?php else: ?>
                <span class="badge badge-red"><span class="badge-dot"></span>Failed</span>
              <?php endif; ?>
            </td>
            <td class="nowrap" style="color:var(--muted);font-size:.79rem"><?= htmlspecialchars($row['created_at']) ?></td>
          </tr>
          <?php endforeach; ?>
        </tbody>
      </table>

      <div class="pagination">
        <div class="pagination-info">
          <?= count($inquiries) ?> of <?= $total ?> result<?= $total !== 1 ? 's' : '' ?>
          <?= $search ? ' for <strong>' . htmlspecialchars($search) . '</strong>' : '' ?>
        </div>
        <div class="pagination-btns">
          <a href="admin.php?page=<?= $page - 1 ?>&q=<?= $searchQ ?>" class="pag-btn <?= $page <= 1 ? 'disabled' : '' ?>">← Prev</a>
          <?php for ($i = max(1, $page - 2); $i <= min($pages, $page + 2); $i++): ?>
            <a href="admin.php?page=<?= $i ?>&q=<?= $searchQ ?>" class="pag-btn <?= $i === $page ? 'active' : '' ?>"><?= $i ?></a>
          <?php endfor; ?>
          <a href="admin.php?page=<?= $page + 1 ?>&q=<?= $searchQ ?>" class="pag-btn <?= $page >= $pages ? 'disabled' : '' ?>">Next →</a>
        </div>
      </div>
    <?php endif; ?>
  </div>
</main>
<?php endif; ?>

</body>
</html>
