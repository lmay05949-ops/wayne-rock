import { createAppKit } from '@reown/appkit'
import { EthersAdapter } from '@reown/appkit-adapter-ethers'
import { mainnet } from '@reown/appkit/networks'
import './style.css'

const projectId = import.meta.env.VITE_REOWN_PROJECT_ID
const metadata = {
  name: 'My Web3 Dashboard',
  description: 'Wallet connection and ABI parity dashboard',
  url: window.location.origin,
  icons: [`${window.location.origin}/favicon.ico`]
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
    </section>

    <section class="status-grid" aria-label="ABI parity overview">
      <article class="status-card"><div class="card-label">FLOOR ORACLE</div><div class="card-value"><span class="ok-dot"></span>13 / 14</div><p>Selectors answered · one reasoned revert</p><code>0x5A82…1bEe</code></article>
      <article class="status-card"><div class="card-label">MINTING-RIGHTS VAULT</div><div class="card-value warn-text">ABI mismatch</div><p>5 / 22 selectors answered at target</p><code>0x2E4C…2738D</code></article>
      <article class="status-card"><div class="card-label">CREDIT BRIDGES</div><div class="card-value"><span class="ok-dot"></span>8 / 8 each</div><p>Both bridge addresses matched</p><code>0xb414…BA57 · 0x4e66…4d58</code></article>
      <article class="status-card"><div class="card-label">LICENCE BRIDGE</div><div class="card-value muted-text">Unverified</div><p>No deployed address provided</p><code>Not configured</code></article>
    </section>

    <section class="notice warning-notice">
      <div class="notice-icon">!</div><div><strong>Important: the vault ABI file describes a different contract.</strong><p>The supplied findings identify <code>abi/EWBMintingRightsVault.json</code> as an <code>EWBWhaleVault</code> interface, not the minting-rights vault at the target address. The reverts are an interface mismatch, not evidence that the deployment is broken. This page does not claim to verify the contracts live.</p></div>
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
      <div class="panel-head"><div><span class="panel-index">02</span><div><h3>Minting-rights vault</h3><p>Target <code>0x2E4C…2738D</code> · checked against the supplied, mismatched ABI</p></div></div><span class="pill danger">5 / 22 answered</span></div>
      <div class="vault-grid"><div><div class="mini-label">ANSWERED</div><p><code>LTV_STANDARD / RARE / EPIC / SUPER_RARE</code></p><strong>800 / 1500 / 3000 / 2500</strong><p><code>paused()</code> → false</p></div><div><div class="mini-label">REVERTED EXAMPLES</div><p><code>lockCount</code>, <code>totalLockedFaceETH</code>, <code>TIER_FLOOR_*</code>, <code>oracle</code>, <code>tokenTiers(1)</code>, <code>calculateFaceValue([1])</code></p></div></div>
      <p class="panel-foot">Per the supplied verified-source note (matchId 47187606), the real minting-rights ABI includes <code>borrowUSDC</code>, <code>repayUSDC</code>, <code>autoRepay</code>, <code>getCredit</code>, <code>getAavePosition</code>, <code>vaultStats</code> and immutable <code>whaleVault</code>. Replace the ABI only after importing that verified source.</p>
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
    <footer><span>My Web3 Dashboard</span><span>Read-only snapshot · Not a live verification or financial recommendation</span></footer>
  </main>
`

if (projectId) {
  createAppKit({
    adapters: [new EthersAdapter()],
    networks: [mainnet],
    projectId,
    metadata,
    features: { analytics: false }
  })
} else {
  const walletArea = document.querySelector('.wallet-area')
  walletArea.innerHTML = '<span class="config-warning">Wallet connection not configured — set VITE_REOWN_PROJECT_ID.</span>'
}
