# Web3 DApp - DeFi 协议平台

基于 Next.js 15 的去中心化金融（DeFi）应用，提供 Swap、流动性池和收益农场功能。

## 📋 目录

- [技术栈](#技术栈)
- [功能特性](#功能特性)
- [项目结构](#项目结构)
- [快速开始](#快速开始)
- [环境配置](#环境配置)
- [页面说明](#页面说明)
- [ABI 管理](#abi-管理)
- [合约集成](#合约集成)
- [部署](#部署)
- [故障排除](#故障排除)

## 🛠 技术栈

### 前端框架
- **Next.js 15** (App Router) - 支持服务端渲染的 React 框架
- **JavaScript** - 纯 JS 实现
- **Tailwind CSS** - 实用优先的 CSS 框架
- **shadcn/ui** - 可复用的 UI 组件库

### Web3 库
- **wagmi v2** - 以太坊 React Hooks
- **viem v2** - 以太坊 TypeScript 接口
- **RainbowKit** - 多钱包支持的钱包连接 UI
- **@metamask/sdk-react** - MetaMask SDK 集成

### 数据可视化
- **ECharts** - 交互式图表（用于 Dashboard）

### 智能合约
- **Foundry** - 合约开发框架
- **OpenZeppelin** - 安全合约库
- **Sepolia Testnet** - 部署网络

## ✨ 功能特性

### 1. Swap - 代币交换

**核心功能**:
- 代币即时交换（基于 AMM）
- 实时价格计算
- 滑点保护
- 流动性管理（添加/移除）
- 交易历史记录

**用户流程**:
1. 连接钱包
2. 选择要交换的代币对（TokenA ↔ TokenB）
3. 输入数量，查看预估输出
4. 确认交易
5. 查看交易结果

**技术特点**:
- 恒定乘积公式（x * y = k）
- 0.3% 交易手续费
- 滑点容忍度可调
- Gas 估算

---

### 2. Pool - 流动性池

**核心功能**:
- 添加流动性（双边存入）
- 移除流动性
- 实时 LP 代币余额
- APY 显示
- 池子储备量查询

**用户流程**:
1. 连接钱包
2. 输入要添加的代币数量
3. 批准（Approve）两个代币
4. 添加流动性，获得 LP 代币
5. 可随时移除流动性，赎回代币

**技术特点**:
- LP 代币代表池子份额
- 按比例分配手续费
- 支持单边或双边移除

---

### 3. Farm - 收益农场

**核心功能**:
- 质押 LP 代币
- 自动计算收益
- 领取奖励代币（RewardToken）
- 多池支持（不同 LP 代币）
- APY 实时显示

**用户流程**:
1. 在 Pool 页面获得 LP 代币
2. 前往 Farm 页面
3. 批准（Approve）LP 代币
4. 质押 LP 代币到指定池
5. 等待收益累积
6. 随时领取奖励或提取本金

**技术特点**:
- 基于区块的奖励分配
- 复利计算
- 支持多池分配点数

---

### 4. Dashboard - 数据总览

**功能**:
- 总锁仓量（TVL）
- 交易量统计
- 用户资产概览
- 收益率排行
- 实时图表展示

---

## 📁 项目结构

```
web3-dapp/
├── app/                        # Next.js 15 App Router 页面
│   ├── dashboard/             # 数据总览页面
│   ├── swap/                  # 代币交换页面
│   ├── pool/                  # 流动性池页面
│   ├── farm/                  # 收益农场页面
│   ├── layout.js              # 根布局（钱包连接）
│   └── page.js                # 首页
├── components/                # React 组件
│   ├── Navbar.js              # 导航栏
│   ├── ApproveButton.js       # 授权按钮组件
│   ├── ErrorFilter.js         # 错误提示过滤器
│   └── ui/                    # shadcn/ui 组件
├── lib/                       # 工具库
│   ├── abis/                  # 智能合约 ABI
│   │   ├── index.js          # ABI 统一导出
│   │   ├── erc20.js          # ERC20 代币 ABI
│   │   ├── swap.js           # Swap 合约 ABI
│   │   ├── stakePool.js      # StakePool 合约 ABI
│   │   └── farm.js           # Farm 合约 ABI
│   ├── utils/                 # 工具函数
│   │   ├── units.js          # 单位转换
│   │   └── format.js         # 格式化函数
│   ├── constants.js           # 常量配置
│   └── wagmiClient.js         # wagmi 配置
├── .env                       # 环境变量
└── package.json               # 依赖配置
```

## 🚀 快速开始

### 前置要求

- **Node.js** >= 18.0.0
- **pnpm/npm/yarn** 包管理器
- **MetaMask** 或其他 Web3 钱包
- **Sepolia Testnet ETH** ([获取测试 ETH](https://sepoliafaucet.com/))

### 安装

```bash
cd web3-dapp
npm install
```

### 运行开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本

```bash
npm run build
npm run start
```

## 🔧 环境配置

在 `web3-dapp/` 目录下创建 `.env` 文件：

```bash
# DeFi Protocol Contract Addresses (Sepolia Testnet)

# Token Addresses
NEXT_PUBLIC_REWARD_TOKEN_ADDRESS=0xb09c7d0757Ed382E2E0F03477671307Dcf7cC30E
NEXT_PUBLIC_TOKEN_A_ADDRESS=0x8a88b830915AEA048Ebf8340ACa47E21b8E342B4
NEXT_PUBLIC_TOKEN_B_ADDRESS=0x2b79645f2Be73db5C001397BA261489DD5D25294

# Protocol Contract Addresses
NEXT_PUBLIC_SWAP_ADDRESS=0x6bc3531769f05ea1b99a92c8fb5eb557c3715801
NEXT_PUBLIC_STAKE_POOL_ADDRESS=0x1ad9af9efd7506666200b0748ce9761adf981417
NEXT_PUBLIC_FARM_ADDRESS=0x55cdf982652a9cbca0a738443d3b3ec73f6e2989
```

⚠️ **注意**: Next.js 要求环境变量以 `NEXT_PUBLIC_` 开头才能在浏览器中访问。

## 📖 页面说明

### /swap - 代币交换页面

**文件**: `app/swap/page.js`

**主要功能**:
- 选择输入/输出代币
- 实时价格计算
- 滑点设置
- 一键交换

**核心 Hooks**:
```javascript
// 读取储备量
const { data: reserves } = useReadContract({
  address: swapAddress,
  abi: SWAP_ABI,
  functionName: 'getReserves'
})

// 执行交换
const { writeContract } = useWriteContract()
await writeContract({
  address: swapAddress,
  abi: SWAP_ABI,
  functionName: 'swap',
  args: [amountIn, amountOutMin, tokenIn]
})
```

---

### /pool - 流动性池页面

**文件**: `app/pool/page.js`

**主要功能**:
- 添加流动性（Approve → AddLiquidity）
- 移除流动性
- 查看 LP 代币余额
- 池子信息展示

**核心 Hooks**:
```javascript
// 添加流动性
await writeContract({
  address: swapAddress,
  abi: SWAP_ABI,
  functionName: 'addLiquidity',
  args: [amountADesired, amountBDesired, amountAMin, amountBMin, to, deadline]
})

// 移除流动性
await writeContract({
  address: swapAddress,
  abi: SWAP_ABI,
  functionName: 'removeLiquidity',
  args: [liquidity, amountAMin, amountBMin, to, deadline]
})
```

---

### /farm - 收益农场页面

**文件**: `app/farm/page.js`

**主要功能**:
- 质押 LP 代币
- 查看待领取奖励
- 领取奖励
- 提取本金
- 多池切换

**核心 Hooks**:
```javascript
// 质押
await writeContract({
  address: farmAddress,
  abi: FARM_ABI,
  functionName: 'deposit',
  args: [poolId, amount]
})

// 领取奖励
await writeContract({
  address: farmAddress,
  abi: FARM_ABI,
  functionName: 'claim',
  args: [poolId]
})
```

---

### /dashboard - 数据总览

**文件**: `app/dashboard/page.js`

**主要功能**:
- 协议总锁仓量（TVL）
- 用户资产统计
- 交易量图表
- APY 排行榜

---

## 📚 ABI 管理

### ABI 文件位置

```
lib/abis/
├── index.js        # 统一导出
├── erc20.js        # ERC20 标准 ABI
├── swap.js         # Swap 合约 ABI
├── stakePool.js    # StakePool 合约 ABI
└── farm.js         # Farm 合约 ABI
```

### 如何使用 ABI

```javascript
// 1. 统一导入（推荐）
import { SWAP_ABI, ERC20_ABI, FARM_ABI } from '@/lib/abis'

// 2. 单独导入
import { SWAP_ABI } from '@/lib/abis/swap'
import { ERC20_ABI } from '@/lib/abis/erc20'
```

### 更新 ABI

当智能合约更新后：

1. 使用 Foundry 生成新 ABI：
```bash
cd ../foundry-demo
forge build
cat out/Swap.sol/Swap.json | jq '.abi' > ../web3-dapp/lib/abis/swap_new.json
```

2. 手动更新 `lib/abis/swap.js`，只保留需要的函数。

---

## 🔌 合约集成

### wagmi 配置

**文件**: `lib/wagmiClient.js`

```javascript
import { createConfig, http } from 'wagmi'
import { sepolia } from 'wagmi/chains'
import { getDefaultConfig } from '@rainbow-me/rainbowkit'

export const config = getDefaultConfig({
  appName: 'DeFi DApp',
  projectId: 'YOUR_WALLET_CONNECT_PROJECT_ID',
  chains: [sepolia],
  transports: {
    [sepolia.id]: http()
  }
})
```

### 常用 Hooks

#### 1. 读取合约数据

```javascript
import { useReadContract } from 'wagmi'

const { data, isLoading, error } = useReadContract({
  address: '0x...',
  abi: SWAP_ABI,
  functionName: 'getReserves'
})
```

#### 2. 写入合约数据

```javascript
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi'

const { data: hash, writeContract } = useWriteContract()
const { isLoading, isSuccess } = useWaitForTransactionReceipt({ hash })

await writeContract({
  address: '0x...',
  abi: SWAP_ABI,
  functionName: 'swap',
  args: [amountIn, amountOutMin, tokenIn]
})
```

#### 3. 监听合约事件

```javascript
import { useWatchContractEvent } from 'wagmi'

useWatchContractEvent({
  address: swapAddress,
  abi: SWAP_ABI,
  eventName: 'Swap',
  onLogs(logs) {
    console.log('New swap event:', logs)
  }
})
```

---

## 🎨 组件复用

### ApproveButton 组件

**用途**: 处理 ERC20 代币授权流程

**文件**: `components/ApproveButton.js`

**使用示例**:
```javascript
import ApproveButton from '@/components/ApproveButton'

<ApproveButton
  tokenAddress={tokenAAddress}
  spenderAddress={swapAddress}
  amount="1000000000000000000"
  onApproveSuccess={() => console.log('Approved!')}
>
  授权 Token A
</ApproveButton>
```

---

## 🚀 部署

### Vercel 部署（推荐）

1. 推送代码到 GitHub
2. 在 [Vercel](https://vercel.com) 导入项目
3. 配置环境变量（`.env` 中的内容）
4. 部署

### 自托管部署

```bash
npm run build
npm run start  # 运行在 http://localhost:3000
```

使用 PM2 进程管理：

```bash
npm install -g pm2
pm2 start npm --name "defi-dapp" -- start
pm2 save
pm2 startup
```

---

## 🐛 故障排除

### 常见问题

#### 1. 钱包连接失败

**问题**: 点击"Connect Wallet"没有反应

**解决方案**:
- 确保安装了 MetaMask 或其他支持的钱包
- 检查是否切换到 Sepolia 测试网
- 清除浏览器缓存并刷新页面

#### 2. 交易失败

**问题**: 交易总是失败或被拒绝

**解决方案**:
- 检查钱包中是否有足够的 ETH（用于 Gas）
- 检查代币余额是否充足
- 检查是否已授权（Approve）代币给合约
- 增加滑点容忍度（Swap 页面）

#### 3. 合约读取错误

**问题**: 页面显示"Failed to fetch"或无限加载

**解决方案**:
- 检查 `.env` 文件中的合约地址是否正确
- 确认合约已部署到 Sepolia 测试网
- 检查 RPC 节点是否可用（尝试切换网络）

#### 4. ABI 不匹配

**问题**: 调用合约函数时报错"function not found"

**解决方案**:
- 确保 ABI 文件与最新部署的合约匹配
- 重新从 Foundry 导出 ABI
- 检查函数名和参数是否正确

---

## 📚 学习资源

### 官方文档
- [Next.js 15](https://nextjs.org/docs)
- [wagmi v2](https://wagmi.sh/)
- [RainbowKit](https://www.rainbowkit.com/)
- [Tailwind CSS](https://tailwindcss.com/docs)

### DeFi 概念
- [Uniswap V2 白皮书](https://uniswap.org/whitepaper.pdf)
- [AMM 原理](https://docs.uniswap.org/contracts/v2/concepts/protocol-overview/how-uniswap-works)
- [流动性挖矿](https://www.coindesk.com/learn/what-is-yield-farming-the-rocket-fuel-of-defi-explained)

---

## 🔒 安全提示

⚠️ **重要提醒**:

1. **仅用于教学目的** - 合约未经审计，请勿在主网使用真实资金
2. **保护私钥** - 永远不要将私钥提交到 Git 仓库
3. **测试网优先** - 始终在测试网充分测试后再考虑主网部署
4. **审查合约** - 与合约交互前，先在 Etherscan 上查看合约代码
5. **滑点风险** - 大额交易可能导致高滑点，注意设置合理的滑点容忍度

---

## 📄 许可证

MIT License

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

## 📧 联系方式

如有问题或建议，请通过 GitHub Issues 联系我们。
