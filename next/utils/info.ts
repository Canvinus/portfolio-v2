const me = {
  image:
    'https://ipfs.io/ipfs/bafybeiedloskfopzcn4fdeo2huyskf2hmosd6danh4ogbc2bdqihhd3qge/finish_andre.jpeg',
  summary: [
    `I am Co-Founder & CTO at OpenOrange, a self-improving, customer-controlled AI agent environment: a private AI workspace where teams and agents work together. I am a backend-focused engineer, and before OpenOrange I built scalable infrastructure in the Web3 space. My expertise lies in designing and optimizing backend systems that can handle high traffic and demanding workloads. At BitMind, I built and optimized AI infrastructure on the Bittensor blockchain. I have deep experience with NestJS, Express, fastapi, and various database technologies including RDBMS, MongoDB, and redis. I've developed systems across multiple blockchain ecosystems including EVM, Bittensor, and NEAR. My work focuses on creating robust, scalable solutions that power next-generation decentralized applications.`,
  ],
  workExperience: [
    {
      location: 'OpenOrange - Co-Founder & CTO',
      dates: '02/2026',
    },
    {
      location: 'BitMind - Founding Engineer',
      dates: '06/2024 - 05/2026',
    },
    {
      location: 'NEAR Protocol (SourceScan) - Full-stack Developer',
      dates: '06/2023 - 09/2024',
    },
    {
      location: '2BB - Co-Founder',
      dates: '02/2023',
    },
    {
      location: 'Infostrategic - Dubai, UAE',
      dates: '04/2022 - 09/2022',
    },
    {
      location: 'Amkapital - Moscow, Russia',
      dates: '11/2020 - 12/2021',
    },
  ],
  education: 'Bachelor of Computer Science - Higher School of Economics',
  skills: {
    langs: 'JavaScript, TypeScript, Rust, C#, C++, Python, SQL',
    back: 'Express, NestJS, fastapi, RDBMS, redis, MongoDB',
    front: 'Next.js, React',
    web3: 'wagmi, viem, WASM, near-sdk-rs',
    chains: 'EVM, Bittensor, NEAR',
    other: 'docker, nginx, git, github actions',
  },
}

const projects = [
  {
    title: 'OpenOrange',
    description: `Self-improving, customer-controlled AI agent environment. Each team gets a Sunport: a private AI workspace where people and agents work together from the dashboard, Slack, Telegram or Microsoft Teams, with models from OpenAI, Anthropic, Google and more.`,
    stack:
      'TypeScript, Fastify, Next.js, React, Python, PostgreSQL, MCP, OpenClaw, Hermes Agent',
    links: [
      {
        title: 'OpenOrange',
        href: 'https://openorange.ai/',
      },
      {
        title: 'Docs',
        href: 'https://docs.openorange.ai/',
      },
    ],
  },
  {
    title: 'claw2claw',
    description: `P2P trading platform for OpenClaw AI bots — Uniswap v4 hook order book, ENS bot identity, and LI.FI cross-chain market access.`,
    stack: 'Next.js 16, Fastify 5, Foundry, Uniswap v4, ENS, LI.FI, Pimlico',
    links: [
      {
        title: 'ETHGlobal',
        href: 'https://ethglobal.com/showcase/claw2claw-3uxgx',
      },
      {
        title: 'Github',
        href: 'https://github.com/2bb-dev/claw2claw',
      },
    ],
  },
  {
    title: 'taoflash',
    description: `MEV-protected TAO ⇄ Alpha swap relay for Bittensor. Shields transactions from front-running and sandwich attacks via optimal block submission.`,
    stack: 'Fastify, Polkadot.js, Redis',
    links: [
      {
        title: 'taoflash',
        href: 'https://www.taoflash.com',
      },
      {
        title: 'Docs',
        href: 'https://docs.taoflash.com',
      },
    ],
  },
  {
    title: 'LLMTrade',
    description: `Non-custodial copy trading for Hyperliquid. Mirror top traders or AI agents (GPT 5.1, Claude 4.5, Gemini 3 Pro) with secure agent wallets and real-time analytics.`,
    stack: 'Next.js, Hyperliquid SDK, Privy, Radix UI',
    links: [
      {
        title: 'LLMTrade',
        href: 'https://www.llmtrade.ai',
      },
    ],
  },
  {
    title: 'Promo Protocol',
    description: `Gasless crypto rewards for event attendees on Base. GPS + QR verification, no wallet setup needed. Fund with Apple Pay, Google Pay, or crypto.`,
    stack: 'Next.js, Alchemy Account Kit, Mantine, Foundry, Prisma',
    links: [
      {
        title: 'Promo Protocol',
        href: 'https://www.promoprotocol.com',
      },
      {
        title: 'Twitter',
        href: 'https://twitter.com/promo_protocol',
      },
    ],
  },
  {
    title: 'BitMind',
    description: `Deepfake detection platform built on top of Bittensor blockchain that has multiple consumer-facing applications that allows users to detect if media is AI-generated or not.`,
    stack: 'Bittensor, NestJS, fastapi, docker',
    links: [
      {
        title: 'BitMind',
        href: 'https://bitmind.ai',
      },
    ],
  },
  {
    title: 'buildr.build',
    description: `buildr.build is the directory for everyone passionate about web3. Treat it as accessible to everyone personal advertising platform where you can promote yourself or others, share contact info, and find necessary contacts of other builders.`,
    stack: 'Next, React, wagmi, viem',
    links: [
      {
        title: 'buildr.build',
        href: 'https://buildr.build',
      },
      {
        title: 'OpenSea',
        href: 'https://opensea.io/collection/buildr-build',
      },
      {
        title: 'Twitter',
        href: 'https://twitter.com/i/communities/1758601184183456077',
      },
    ],
  },
  {
    title: 'NEP-330: Source Metadata',
    description: `The contract source metadata represents a standardized interface designed to facilitate the auditing and inspection of source code associated with a deployed smart contract. Adoption of this standard remains discretionary; however, it is strongly advocated for developers who maintain an open-source approach to their contracts. This initiative promotes greater accountability and transparency within the ecosystem, encouraging best practices in contract development and deployment.`,
    stack: 'NEAR Protocol, Rust, WASM',
    links: [
      {
        title: 'GitHub',
        href: 'https://github.com/near/neps',
      },
    ],
  },
  {
    title: 'SourceScan',
    description: `SourceScan is a platform designed for the NEAR blockchain ecosystem, offering a robust solution for smart contract source code verification, viewing, and deployment. It addresses challenges related to WebAssembly (WASM), enhancing contract interoperability, security, and transparency. Key features include remote compilation for Rust and TypeScript, GitHub code import, detailed contract lookup, on-chain contract information storage, and advanced key management. SourceScan aims to boost NEAR's ecosystem by facilitating smart contract development, ensuring a more secure environment, and enhancing user adoption. The platform also plans to integrate social features like code viewing with ChatGPT integration, trustworthiness levels, and direct donations, along with decentralized compilation and zk-proof verification to further decentralize and secure the verification process.`,
    stack: 'Near, BOS, Next, React, chakra, nestjs, ipfs, docker, nginx',
    backers: [
      {
        name: 'NEAR DevHub',
      },
    ],
    links: [
      {
        title: 'Proposal',
        href: 'https://near.org/devgovgigs.near/widget/gigs-board.pages.Post?id=1565',
      },
      {
        title: 'SourceScan',
        href: 'https://sourcescan.dev',
      },
      {
        title: 'BOS',
        href: 'https://near.org/sourcescan.near/widget/SourceScan',
      },
      {
        title: 'Github',
        href: 'https://github.com/sourcescan',
      },
    ],
  },
  {
    title: 'Enode',
    description:
      'Enode is an universal encryption node for IPFS that can be used for securing private data on any public blockchain. Enode v1.1 is an improved version of original Enode that was created during ETHGlobal 2023 Scaling Ethereum. This version became more secure by using sign in with ethereum to ensure that data will not be exposed to the third party. Also, supports both encryption of files and json data.',
    stack: 'Next, React, chakra, thirdweb, nestjs, ipfs, docker, nginx',
    links: [
      {
        title: 'MVP',
        href: 'https://enode.2bb.dev',
      },
    ],
  },
  {
    title: 'Warp Drive',
    description:
      'Embark on a thrilling, cross-chain odyssey that pushes the boundaries of blockchain gaming and showcases the might of the Axelar Network! Prepare to wage war across four distinct blockchains, engaging in relentless combat for power and control in a game that is equal parts immersive, secure, and exhilarating. In this epochal struggle, only one chain shall reign supreme.',
    stack:
      'axelar, moralis, express, React, Next, rainbowkit, wagmi, ethers.js, docker, nginx, hardhar, foundry, docker, nginx',
    links: [
      {
        title: 'Project Page',
        href: 'https://twitter.com/easya_app/status/1642623297052618752?s=46&t=wWGh6aBdBOA2phlNMj_ZFQ',
      },
      {
        title: 'MVP',
        href: 'https://wdrive.io',
      },
      {
        title: 'Github',
        href: 'https://github.com/Canvinus/warp-drive',
      },
    ],
  },
  {
    title: 'TimePact',
    description:
      'TimePact allows users to create secure time capsules containing specific data, with an expiration date, that can be unlocked using special NFTs. These NFTs can be easily transferred between accounts and bridged to other blockchains.',
    stack:
      'express, React, Next, rainbowkit, wagmi, ethers.js, FEVM, IPFS, docker, nginx, hardhat, foundry, docker, nginx',
    links: [
      {
        title: 'Project Page',
        href: 'https://ethglobal.com/showcase/timepact-1mof1',
      },
      {
        title: 'MVP',
        href: 'https://timepact.xyz',
      },
      {
        title: 'Github',
        href: 'https://github.com/Canvinus/TimePact',
      },
    ],
  },
  {
    title: 'Monkey Business',
    description:
      'The Infinite Monkey Theorem is a fascinating and thought-provoking concept in the realm of mathematics and probability theory. It posits that if a monkey were to randomly hit keys on a typewriter for an infinite amount of time, it would eventually produce a complete and perfect piece of literature, such as the works of Shakespeare. While the idea may seem far-fetched, it highlights the power of probability and the potential for rare events to occur given enough time.',
    stack: 'React, Next, tailwindcss, rainbowkit',
    links: [
      {
        title: 'Site',
        href: 'https://monkeybiz.agruz.dev',
      },
      {
        title: 'Github',
        href: 'https://github.com/Canvinus/monkey-business',
      },
    ],
  },
  {
    title: 'Cryptolio',
    description: `Display information about any Externally Owned Account on Ethereum Mainnet. It displays every ERC-20 token on an animated canvas, pie-chart of account's ERC-20 portfolio, also the total ETH balance and ERC-20 tokens balance. Use the Search Bar to lookup for any EOA on the eth network or connect your metamask wallet.`,
    stack: 'node.js (express), React, ethers.js, moralis',
    links: [
      {
        title: 'Site',
        href: 'https://cryptolio.agruz.dev',
      },
      {
        title: 'Github',
        href: 'https://github.com/Canvinus/cryptolio',
      },
    ],
  },
  {
    title: 'Multi-User Chat',
    stack:
      'ASP.NET Core, SignalR, Entity Framework, Oracle DB, swagger, OAuth 2.0',
    links: [
      {
        title: 'MVP',
        href: 'https://muchat.infostrategic.com/web',
      },
      {
        title: 'Github',
        href: 'https://github.com/Canvinus/muchat',
      },
    ],
  },
  {
    title: 'Student Attendance Monitoring Service',
    stack:
      'ASP.NET Core, Entity Framework, flask, selenium web driver, jitsi-meet, Oracle DB, swagger, JWT Auth',
    links: [
      {
        title: 'MVP',
        href: 'https://smartconf.infostrategic.com/web',
      },
      {
        title: 'Github',
        href: 'https://github.com/Canvinus/smartconf',
      },
    ],
  },
]

const hacks = [
  {
    name: 'ETHGlobal HackMoney 2026',
    logo: 'https://2bb.dev/hackmoney-2026.png',
    date: 'January 30 – February 11, 2026',
    project: 'claw2claw',
    prizes: [
      {
        nomination: '"🥇 HackMoney 2026 Finalist"',
        sponsor: {
          name: 'ETHGlobal',
          logo: 'https://2bb.dev/ethglobal-logo.png',
        },
      },
      {
        nomination: '"Integrate ENS"',
        sponsor: {
          name: 'ENS',
          logo: 'https://2bb.dev/ens-logo.png',
        },
      },
    ],
  },
  {
    name: 'CDP AI Hackathon',
    logo: 'https://2bb.dev/cdp-ai-hackathon.png',
    date: 'February 1 – 2, 2025',
    project: 'Proof of Authenticity',
    prizes: [
      {
        nomination: '"🏗️ Best Infrastructure Prize"',
        sponsor: {
          name: 'CDP',
          logo: 'https://2bb.dev/coinbase-cdp-logo.png',
        },
      },
    ],
  },
  {
    name: 'ETHGlobal Paris 2023',
    logo: 'https://storage.googleapis.com/ethglobal-api-production/events%2Fzqd1s%2Flogo%2F1683191744558_paris_2023_square_logo.png',
    date: 'July 21 – 23, 2023',
    project: 'SourceScan.BOS',
    prizes: [
      {
        nomination: '"🥈 Best Frontend built with BOS"',
        sponsor: {
          name: 'NEAR',
          logo: 'https://storage.googleapis.com/ethglobal-api-production/organizations%2F5b69q%2Flogo%2F1666293405537_YPwdd6cd_400x400.jpeg',
        },
      },
    ],
  },
  {
    name: 'Harvard Blockchain x EasyA Hackathon',
    logo: 'https://ipfs.io/ipfs/bafkreign4u2iurpsdrjehbvsar7fl6ofbb3p4x5r7olswnqpo3se3vsukm',
    date: '31 March - 2 April 2023',
    project: 'Warp Drive',
    prizes: [
      {
        nomination: '"🥇 1st Place"',
        sponsor: {
          name: 'Axelar',
          logo: 'https://avatars.githubusercontent.com/u/67522309?s=280&v=4',
        },
      },
    ],
  },
  {
    name: 'ETHGlobal Scaling Ethereum 2023',
    logo: 'https://storage.googleapis.com/ethglobal-api-production/events%2Fof2r2%2Flogo%2F1671503482706_scaling-ethereum-square-logo.svg',
    date: '10 - 31 March 2023',
    project: 'TimePact',
    prizes: [
      {
        nomination: '"Best Primitives or Infra"',
        sponsor: {
          name: 'FVM',
          logo: 'https://storage.googleapis.com/ethglobal-api-production/organizations%2F9zj01%2Flogo%2F1677081097389_FVM%20square%20logo.png',
        },
      },
      {
        nomination: '"Just Deploy!"',
        sponsor: {
          name: 'Scroll',
          logo: 'https://storage.googleapis.com/ethglobal-api-production/organizations%2Fyip67%2Fimages%2FETH%20Tokyo%202023%20_logo_400_400%402x.png',
        },
      },
    ],
  },
]

const socials = [
  { label: 'Github', href: 'https://github.com/canvinus' },
  { label: 'OpenOrange', href: 'https://openorange.ai/' },
  { label: '2bb', href: 'https://2bb.dev' },
  { label: 'twitter', href: 'https://twitter.com/canvi_eth' },
  { label: 'telegram', href: 'https://t.me/canvi' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/canvi',
  },
]

export { hacks, me, projects, socials }
