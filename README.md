# The Kitchen (and $COOKED)

https://cookedmeme.fyi is **The Kitchen**: a no-code token maker for BlockDAG (chain 1404) and Base. Pick a name, a
ticker and a supply, and one transaction makes a plain fixed-supply token (no owner, no tax, no mint), opens its pool
(Reef on BlockDAG, Uniswap on Base) and burns the pool's LP tokens. On BlockDAG it costs 5,000 BDAG plus the starting
liquidity. Beta: reviewed in-house, not independently audited.

| Chain | Contract | Source |
|---|---|---|
| BlockDAG (1404) | `KitchenServe` 0xF30f5E4f46AcAE803815B82CfEC5CD8Fc77eF394 | reef-dex-site, `contracts/contracts/kitchen/KitchenServe.sol` |
| Base (8453) | `KitchenServeUniV2` 0x47082e6E40ee74E874C4981e2d62f4F65faf619D | reef-dex-site, `contracts/contracts/kitchen/KitchenServeUniV2.sol` |
| BlockDAG, retired | `KitchenFactory` 0x0E331686ee029EfafFC3a5cFda0ee3c7006F8A98 | reef-dex-site, `contracts/contracts/kitchen/KitchenFactory.sol` |

Pages: `index.html` (front page), `cook/` (the maker, with both chains in `CHAINS`), `t/` (token pages, `/t/?a=0x…`),
`profile/` (profiles and community takeovers), `promo/` (New Year promo: launches until 31 Jan 2027, checks until 14 Feb, then it switches itself off).
Wallets: `wallet.js` (shared by the Undercurrent Works apps) offers a browser wallet, a wallet app's own browser, or
WalletConnect, on both chains; the settings for this site are at its top.
Static files, no build step; Cloudflare Pages publishes `main`. Local testing: `?factory=0x…&rpc=http://127.0.0.1:8545`
(localhost only).

## The original COOKED (`/cooked/`)

COOKED started the Kitchen: a meme token on BlockDAG (chain 1404), sold from one bonding curve ("the oven") with no
presale and no owner. The sale is over and can't reopen. All four orders came from the Kitchen's own wallet, which then
put all 800 million COOKED into the Reef pool and burned those pool tokens. COOKED trades on Reef, and it can go to zero.

The sale can't change any more, so the page (`cooked/index.html`) has its record written in, with a link to each
transaction. Only the Reef pool is read live. The page never connects to a wallet.

Built by Undercurrent Works.
