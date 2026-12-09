import { createAppKit } from '@reown/appkit'
import { EthersAdapter } from '@reown/appkit-adapter-ethers'
import { mainnet } from '@reown/appkit/networks'
import './style.css'

// Public client identifier of the Reown project. It is not a wallet secret: it ships in the
// browser bundle by design, and the allowed-origin list in the Reown dashboard is what limits
// where it works. A build-time VITE_REOWN_PROJECT_ID overrides it.
const PUBLIC_REOWN_PROJECT_ID = 'dd83e8154cb2207859f908450268a808'
const projectId = import.meta.env.VITE_REOWN_PROJECT_ID || PUBLIC_REOWN_PROJECT_ID

// GitHub Pages serves this site from a subpath, so metadata URLs follow the deployed directory.
const siteUrl = new URL('.', window.location.href).href
const metadata = {
  name: 'My Web3 Dashboard',
  description: 'Wallet connection and ABI parity dashboard',
  url: siteUrl,
  icons: [new URL('favicon.svg', siteUrl).href]
}

const app = document.querySelector('#app')
app.innerHTML = `
  <main class="shell">
    <header class="topbar">
      <a class="brand" href="#top" aria-label="My Web3 Dashboard home"><span class="brand-mark">W3</span><span>My Web3 Dashboard</span></a>
      <div class="wallet-area">
        <span class="chain-badge"><i></i> Ethereum Mainnet</span>
        <appkit-button></appkit-button>
      </div>
    </header>

    <section class="hero" id="top">
      <div class="eyebrow"><span class="live-dot"></span> ON-CHAIN INTERFACE STATUS</div>
      <h1>Know what each<br /><em>contract actually answers.</em></h1>
      <p class="hero-copy">Wallet connection and selector-level ABI parity, presented by deployed address—not assumed from an ABI filename.</p>
      <div class="snapshot-line"><span class="snapshot-icon">◷</span> Snapshot supplied from <code>live-readings</code> · block <strong>26,585,274</strong> · Dec 8, 2026 11:45 UTC <span class="tag">HISTORICAL</span></div>
      <div class="wallet-status" id="wallet-status" role="status">Wallet not connected · read-only, no signing or transactions</div>
    </section>

    <section class="status-grid" aria-label="ABI parity overview">
      <article class="status-card"><div class="card-label">FLOOR ORACLE</div><div class="card-value"><span class="ok-dot"></span>13 / 14</div><p>Selectors answered · one reasoned revert</p><code>0x5A82…1bEe</code></article>
      <article class="status-card"><div class="card-label">MINTING-RIGHTS VAULT</div><div class="card-value warn-text">ABI mismatch</div><p>5 answered · 17 reverted · debt unread</p><code>0x2E4C…2738D</code></article>
      <article class="status-card"><div class="card-label">CREDIT BRIDGES</div><div class="card-value"><span class="ok-dot"></span>8 / 8 each</div><p>Both bridge addresses matched</p><code>0xb414…BA57 · 0x4e66…4d58</code></article>
      <article class="status-card"><div class="card-label">LICENCE BRIDGE</div><div class="card-value muted-text">Unverified</div><p>No deployed address provided</p><code>Not configured</code></article>
    </section>

    <section class="notice warning-notice">
      <div class="notice-icon">!</div><div><strong>Confirmed: the file named for the minting-rights vault holds the whale vault's interface.</strong><p>It is <code>EWBWhaleVault</code>, verified at <code>0x7048fDfA11f70B7f4cD08ba5e8F7F299DCb07529</code> (matchId 51382923), while the target <code>0x2E4C26B33Ae96823e1C37cDbCB28dF0169A2738D</code> is <code>EWBMintingRightsVault</code> (matchId 47187606). That explains the 5-of-22 result exactly: the five that answered — <code>LTV_STANDARD</code>, <code>LTV_RARE</code>, <code>LTV_EPIC</code>, <code>LTV_SUPER_RARE</code> and <code>paused()</code> — are declared by both interfaces, and every revert is a whale-vault-only getter. Both verified ABIs are in <code>abi/</code>; this page still makes no live reads.</p></div>
    </section>

    <section class="section-heading"><div><div class="eyebrow">ADDRESS-LEVEL READINGS</div><h2>Selector parity</h2></div><span class="section-note">Read-only report · supplied snapshot</span></section>
    <section class="panel">
      <div class="panel-head"><div><span class="panel-index">01</span><div><h3>Floor oracle</h3><p>Reported deployed interface at <code>0x5A82…1bEe</code></p></div></div><span class="pill success">13 answered · 1 reverted</span></div>
      <div class="table-wrap"><table><thead><tr><th>Selector</th><th>Reported result</th><th>Status</th></tr></thead><tbody>
        <tr><td><code>getFloorPriceETH()</code></td><td>11 ETH</td><td><span class="state good">ANSWERED</span></td></tr>
        <tr><td><code>getFloorPriceUSD()</code></td><td>16,089</td><td><span class="state good">ANSWERED</span></td></tr>
        <tr><td><code>getETHUSDPrice()</code></td><td>1.46265e21</td><td><span class="state good">ANSWERED</span></td></tr>
        <tr><td><code>useManualFloor()</code> · <code>manualFloorETH()</code></td><td>true · 11 ETH</td><td><span class="state good">ANSWERED</span></td></tr>
        <tr><td><code>manualFloorSetAt()</code> · <code>manualFloorMaxAge()</code></td><td>1,796,583,227 · 604,800 sec</td><td><span class="state good">ANSWERED</span></td></tr>
        <tr><td><code>owner()</code> · <code>ewbPool()</code></td><td><code>0xc82A…46cf</code> · zero address</td><td><span class="state good">ANSWERED</span></td></tr>
        <tr><td><code>twapWindow()</code> · <code>MAX_MANUAL_FLOOR_NO_TWAP()</code></td><td>2,592,000 sec · 50 ETH</td><td><span class="state good">ANSWERED</span></td></tr>
        <tr><td><code>chainlinkMaxAge()</code> · <code>MANUAL_FLOOR_MAX_DEVIATION_BPS()</code></td><td>3,600 sec · 500 bps</td><td><span class="state good">ANSWERED</span></td></tr>
        <tr><td><code>getTWAPFloorExternal()</code></td><td>Reverted: “Pool not set”</td><td><span class="state bad">REVERTED</span></td></tr>
      </tbody></table></div>
      <p class="panel-foot">With <code>ewbPool()</code> at the zero address, the supplied report says the 5% TWAP deviation guard cannot be enforced. Manual floor cap: 50 ETH; manual floor max age: seven days.</p>
    </section>

    <section class="panel">
      <div class="panel-head"><div><span class="panel-index">02</span><div><h3>Minting-rights vault</h3><p>Target <code>0x2E4C…2738D</code> · the supplied <code>EWBWhaleVault</code> ABI's 22 selectors were queried at this address</p></div></div><span class="pill danger">5 answered · 17 reverted</span></div>
      <div class="vault-grid"><div><div class="mini-label">ANSWERED AT THE TARGET</div><p><code>LTV_STANDARD / RARE / EPIC / SUPER_RARE</code></p><strong>800 / 1500 / 3000 / 2500</strong><p><code>paused()</code> → false</p><p class="mini-note">The ladder does not rise with rarity: <code>SUPER_RARE</code> is 2500 bps (25%), below <code>EPIC</code> at 3000 bps (30%). Both credit bridges report <code>ltvBps()</code> 3000, so 30% is the rate reported in use. The 2500 is shown as read, not corrected.</p></div><div><div class="mini-label">REVERTED — MISMATCH, NOT ABSENCE</div><p><code>lockCount</code>, <code>totalLockedFaceETH</code>, <code>TIER_FLOOR_*</code>, <code>oracle</code>, <code>tokenTiers(1)</code>, <code>calculateFaceValue([1])</code></p><p class="mini-note">These selectors belong to the supplied interface, so a revert reports that the vault does not implement that interface. It is not evidence that the vault has no locks or no face value.</p></div></div>
      <div class="vault-unread"><div class="mini-label">NEVER QUERIED — AND NOW READABLE FROM <code>abi/EWBMintingRightsVault.json</code></div><p><code>borrowUSDC(uint256 lockId, uint256[] tokenIds, uint256 amount) → creditId</code> · <code>repayUSDC(uint256 creditId, uint256 amount)</code> · <code>autoRepay(uint256 creditId, uint256 amount)</code></p><p><code>getCredit(uint256) → (lockId, borrowed, creditLimit, borrowedAt, active)</code> · <code>credits(uint256)</code> · <code>creditCount()</code> · <code>lockToCredit(uint256)</code> · <code>totalBorrowed()</code> · <code>totalRepaid()</code> · <code>vaultStats() → (borrowed, repaid, net, creditCount)</code> · <code>getAavePosition() → (totalCollateral, totalDebt, availableBorrows, healthFactor)</code></p><p class="mini-note">None of these was called in the snapshot, so the delegatee's USDC debt, Aave position and lock state stay unstated rather than zero. They are unread, not unreadable: the interface is verified and in the repository now. The <code>vaultStats()</code> figures in the bridges panel are those bridges' own responses — same name, three fields, different meaning.</p></div>
      <p class="panel-foot">The mismatch is settled: this panel now reports an interface mismatch and the verified interfaces behind it, not the vault's position. Reading its USDC debt is the next step, not this one.</p>
    </section>

    <section class="panel">
      <div class="panel-head"><div><span class="panel-index">03</span><div><h3>Credit bridges</h3><p>Both addresses reported as matching <code>EWBCreditBridge</code></p></div></div><span class="pill success">8 / 8 each</span></div>
      <div class="table-wrap"><table><thead><tr><th>Selector</th><th><code>0xb414…BA57</code> · verified</th><th><code>0x4e66…4d58</code> · V2</th></tr></thead><tbody>
        <tr><td><code>whaleVault()</code></td><td><code>0x2E4C…2738D</code></td><td><code>0x7B9f…9A08</code></td></tr>
        <tr><td><code>deltaVault()</code></td><td><code>0x173e…C12D</code></td><td><code>0x6EF4…9D41</code></td></tr>
        <tr><td><code>ltvBps()</code> · <code>paused()</code></td><td>3000 · false</td><td>3000 · false</td></tr>
        <tr><td><code>bridgeBalance()</code></td><td>0</td><td>0.03 ETH</td></tr>
        <tr><td><code>totalBridgeDeployed()</code></td><td>0</td><td>0</td></tr>
        <tr><td><code>MAX_DEPLOYMENT_ETH()</code></td><td>6391 ETH</td><td>6391 ETH</td></tr>
        <tr><td><code>vaultStats()</code></td><td>0 · 0 · 3000</td><td>0.03 ETH · 0 · 3000</td></tr>
      </tbody></table></div>
      <p class="panel-foot">The bridges are reported wired to different vaults and different delta pointers.</p>
    </section>

    <section class="bottom-grid">
      <article class="panel compact"><div class="eyebrow">NOT DEPLOYED / UNVERIFIED</div><h3>Other interfaces</h3><p><code>EWBLicenceBridge</code> has no deployed address in the supplied report. <code>EWBLockAdapter</code> describes a repository contract exercised in fork tests; it is not reported deployed on Mainnet.</p></article>
      <article class="panel compact"><div class="eyebrow">READING LIMIT</div><h3>Unavailable means unavailable</h3><p>The supplied snapshot says lock count, tier floors and face-value calculation are unavailable at the delegatee address. It reports two locks and 630 ETH face in V2 records; this page does not reproduce those records or infer missing values.</p></article>
    </section>
    <section class="panel" id="inventory">
      <div class="panel-head"><div><span class="panel-index">04</span><div><h3>Addresses, ABIs and verification</h3><p>Ethereum Mainnet (chain 1), verified sources</p></div></div><span class="pill success">4 exact matches</span></div>
      <p class="mini-note">Each file in <code>abi/</code> is that contract's own published ABI from Sourcify for the address below: creation and runtime are both <code>exact_match</code> against the deployed bytecode. An ABI proves the interface and the source logic; it does not prove the deployment is configured, wired or funded, and nothing here is read live.</p>
      <div class="table-wrap"><table><thead><tr><th>Contract</th><th>Address</th><th>Verification</th></tr></thead><tbody>
        <tr><td><code>EWBGorillaOracle</code></td><td><code>0x5a82a37899219f58cBd21D7F1873554eb5A21bEe</code></td><td>exact match · 2026-07-31 · 43136215</td></tr>
        <tr><td><code>EWBWhaleVault</code></td><td><code>0x7048fDfA11f70B7f4cD08ba5e8F7F299DCb07529</code></td><td>exact match · 2026-09-20 · 51382923</td></tr>
        <tr><td><code>EWBMintingRightsVault</code></td><td><code>0x2E4C26B33Ae96823e1C37cDbCB28dF0169A2738D</code></td><td>exact match · 2026-09-06 · 47187606</td></tr>
        <tr><td><code>EWBCreditBridge</code></td><td><code>0xb4145e014A8338531f136FE73ECFed0dd452BA57</code></td><td>exact match · 2026-09-23 · 51561995</td></tr>
        <tr><td>Delta vault, bridge-wired</td><td><code>0x173ee583c3263fBe41ac08B25484E9798102C12D</code></td><td>no verified source</td></tr>
        <tr><td>Second bridge</td><td><code>0x4e66693a…e64d58</code></td><td>abbreviated in the report · no verified source</td></tr>
        <tr><td>Vault behind it</td><td><code>0x7B9fe9a6965F6b4878821eE2bBeE84C641639A08</code></td><td>no verified source</td></tr>
        <tr><td>Delta vault behind it</td><td><code>0x6EF4276FC86d0Bf3DCC0321eeA18fbe6400e9D41</code></td><td>no verified source</td></tr>
      </tbody></table></div>
      <div class="vault-unread"><div class="mini-label">WIRING, AS CONSTRUCTORS AND GETTERS REPORT IT</div><p><code>EWBWhaleVault(0x7048…)</code> → <code>oracle</code> <code>0x5a82…</code> · <code>EWBMintingRightsVault(0x2E4C…)</code> → <code>whaleVault</code> <code>0x7048…</code> · <code>EWBCreditBridge(0xb414…)</code> → <code>whaleVault</code> <code>0x2E4C…</code>, <code>deltaVault</code> <code>0x173e…</code></p><p class="mini-note">The bridge's <code>whaleVault()</code> is therefore the minting-rights vault, one address away from the whale vault itself. The report's labels follow the bridge's naming, which is how the two roles came to read as one address.</p></div>
      <div class="vault-unread"><div class="mini-label">CONSTANTS THE VERIFIED SOURCES HARDCODE</div><p><code>BALLET_WALLET</code> <code>0xc82A59594560A3010F336ebe2e9CC4794DCD46cf</code> — the value the report read as <code>owner()</code> · <code>USDC</code> <code>0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48</code> (6 decimals) · Aave v3 Pool <code>0x87870Bca3F3fD6335C3F4ce8392D69350B4fA4E2</code></p><p class="mini-note">All four contracts compile with <code>solc 0.8.19</code>, optimizer 200 runs, <code>viaIR</code>, evmVersion paris, ipfs bytecode hash, GPL-3.0. Etherscan reports no contract security audit submitted for any of them.</p></div>
      <div class="vault-unread"><div class="mini-label">FILES IN THIS REPOSITORY</div>
        <ol class="inv-steps">
          <li><code>abi/EWBMintingRightsVault.json</code> — the delegatee target's own interface, including <code>borrowUSDC</code>, <code>getCredit</code>, <code>getAavePosition</code> and <code>vaultStats</code>.</li>
          <li><code>abi/EWBWhaleVault.json</code> — the interface the supplied file actually contained, with <code>lockCount</code>, <code>TIER_FLOOR_*</code> and <code>calculateFaceValue</code>.</li>
          <li><code>abi/EWBCreditBridge.json</code> and <code>abi/EWBGorillaOracle.json</code> — the two contracts the snapshot read successfully.</li>
          <li><code>abi/README.md</code> — addresses, match ids, wiring and the compiler settings, plus the debt getters to read next.</li>
        </ol>
      </div>
      <p class="panel-foot">Every getter in these interfaces is a view call, so reading them stays read-only: no signature is requested and no transaction is built.</p>
    </section>
    <footer><span>My Web3 Dashboard</span><span>Read-only snapshot · Not a live verification or financial recommendation</span><a class="footer-link" href="#inventory">ABI &amp; address inventory</a></footer>
  </main>
`

const MAINNET_CHAIN_ID = 1
const walletStatus = document.querySelector('#wallet-status')

if (projectId) {
  const modal = createAppKit({
    adapters: [new EthersAdapter()],
    networks: [mainnet],
    projectId,
    metadata,
    features: { analytics: false }
  })

  // Read-only status. The address and chain ID are read from AppKit's own state; the page never
  // asks for a signature, builds a transaction or touches the wallet provider, and a wallet on any
  // chain other than Ethereum Mainnet (1) is refused instead of being read.
  function renderWalletStatus() {
    let account
    try {
      // getAccount throws until a chain namespace is active, which means "not connected" here.
      account = modal.getAccount('eip155')
    } catch {
      account = undefined
    }

    const chainId = Number(modal.getChainId())

    if (!account?.isConnected) {
      walletStatus.className = 'wallet-status'
      walletStatus.textContent = 'Wallet not connected · read-only, no signing or transactions'
      return
    }

    if (chainId !== MAINNET_CHAIN_ID) {
      walletStatus.className = 'wallet-status wrong-chain'
      walletStatus.textContent = `Wrong network${chainId ? ` (chain ${chainId})` : ''} — only Ethereum Mainnet (chain 1) is read. Switch network to continue.`
      return
    }

    walletStatus.className = 'wallet-status connected'
    walletStatus.textContent = `Read-only on Ethereum Mainnet (chain 1) · ${account.address}`
  }

  modal.ready().then(renderWalletStatus)
  modal.subscribeAccount(renderWalletStatus)
  modal.subscribeNetwork(renderWalletStatus)
} else {
  const walletArea = document.querySelector('.wallet-area')
  walletArea.innerHTML = '<span class="config-warning">Wallet connection not configured — set VITE_REOWN_PROJECT_ID.</span>'
}
