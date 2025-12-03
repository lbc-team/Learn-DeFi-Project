# Foundry DeFi 智能合约

完整的 DeFi 协议智能合约实现，包括 Swap（AMM）、流动性池和收益挖矿功能。

## 📁 项目结构

```
foundry-demo/
├── src/                        # 智能合约
│   ├── Swap.sol               # AMM（Uniswap V2 风格）带 LP 代币
│   ├── StakePool.sol          # 单池质押（质押 LP 代币）
│   ├── Farm.sol               # 多池挖矿，支持分配点数
│   ├── RewardToken.sol        # DRT - 奖励代币
│   ├── Token.sol              # 基础 ERC20 代币
│   ├── TokenA.sol             # TKA - 代币 A
│   └── TokenB.sol             # TKB - 代币 B
├── script/                    # 部署脚本
│   ├── DeployTokens.s.sol    # 部署所有 ERC20 代币
│   ├── DeployContracts.s.sol # 部署核心合约
│   ├── Deploy.s.sol          # 主部署脚本
│   └── TestStakingFlow.s.sol # 测试质押流程
├── test/                      # 测试文件
├── broadcast/                 # 部署记录
└── .env                       # 环境变量
```

## 🚀 快速开始

### 前置要求

安装 Foundry:
```bash
curl -L https://foundry.paradigm.xyz | bash
foundryup
```

### 环境配置

在 `foundry-demo/` 目录下创建 `.env` 文件:

```bash
# 私钥（不含 0x 前缀）
PRIVATE_KEY=your_private_key_here

# RPC URLs
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_KEY

# Etherscan API（用于合约验证）
ETHERSCAN_API_KEY=your_etherscan_api_key

# 已部署的合约地址（Sepolia 测试网）
REWARD_TOKEN_ADDRESS=0xb09c7d0757Ed382E2E0F03477671307Dcf7cC30E
TOKEN_A_ADDRESS=0x8a88b830915AEA048Ebf8340ACa47E21b8E342B4
TOKEN_B_ADDRESS=0x2b79645f2Be73db5C001397BA261489DD5D25294
SWAP_ADDRESS=0x6bc3531769f05ea1b99a92c8fb5eb557c3715801
STAKE_POOL_ADDRESS=0x1ad9af9efd7506666200b0748ce9761adf981417
FARM_ADDRESS=0x55cdf982652a9cbca0a738443d3b3ec73f6e2989
```

### 安装依赖

```bash
cd foundry-demo
forge install
```

### 编译合约

```bash
forge build
```

### 运行测试

```bash
forge test
forge test -vvv  # 详细输出
```

## 📋 合约说明

### 1. Swap.sol - 带 LP 代币的 AMM

**功能**: 自动化做市商（Uniswap V2 风格），合约本身**就是** LP 代币。

**核心特性**:
- 恒定乘积公式: `x * y = k`
- 0.3% 交易手续费
- 首次 1000 个 LP 代币永久锁定
- 继承 ERC20（合约本身就是 LP 代币）

**重要**: 这个合约**就是** LP 代币！它继承自 ERC20，所以当用户添加流动性时，他们收到的 LP 代币就是由这个合约本身铸造的。

**主要函数**:
```solidity
// 添加流动性
function addLiquidity(
    uint256 amountADesired,
    uint256 amountBDesired,
    uint256 amountAMin,
    uint256 amountBMin,
    address to,
    uint256 deadline
) external returns (uint256 amountA, uint256 amountB, uint256 liquidity)

// 移除流动性
function removeLiquidity(
    uint256 liquidity,
    uint256 amountAMin,
    uint256 amountBMin,
    address to,
    uint256 deadline
) external returns (uint256 amountA, uint256 amountB)

// 代币交换
function swap(uint256 amountIn, uint256 amountOutMin, address tokenIn) external
```

**Gas 估算**:
- addLiquidity: ~150,000 gas
- removeLiquidity: ~120,000 gas
- swap: ~90,000 gas

---

### 2. StakePool.sol - 单池质押

**功能**: 用户可以质押 LP 代币，赚取 RewardToken 奖励。

**核心特性**:
- 单一质押池（质押 Swap 合约的 LP 代币）
- 按区块线性释放奖励
- 每个区块奖励 = `rewardPerBlock`

**主要函数**:
```solidity
// 质押 LP 代币
function stake(uint256 amount) external

// 提取 LP 代币
function withdraw(uint256 amount) external

// 领取奖励
function getReward() external

// 查询待领取奖励
function earned(address account) public view returns (uint256)
```

**奖励计算公式**:
```
用户奖励 = (用户质押量 / 总质押量) × 每区块奖励 × 经过的区块数
```

**Gas 估算**:
- stake: ~80,000 gas
- withdraw: ~70,000 gas
- getReward: ~60,000 gas

---

### 3. Farm.sol - 多池挖矿

**功能**: 支持多个质押池，每个池有不同的分配点数（allocation points）。

**核心特性**:
- 支持多个质押池
- 每个池有独立的分配权重
- Owner 可以添加新池、调整分配点数
- 基于区块的奖励分配

**主要函数**:
```solidity
// 存入 LP 代币到指定池
function deposit(uint256 pid, uint256 amount) external

// 从指定池提取 LP 代币
function withdraw(uint256 pid, uint256 amount) external

// 领取指定池的奖励
function claim(uint256 pid) external

// 查询待领取奖励
function pendingReward(uint256 pid, address user) external view returns (uint256)
```

**Owner 函数**:
```solidity
// 添加新的质押池
function addPool(uint256 allocPoint, IERC20 lpToken, bool withUpdate) external onlyOwner

// 更新池的分配点数
function setPool(uint256 pid, uint256 allocPoint, bool withUpdate) external onlyOwner
```

**奖励分配逻辑**:
```
池的奖励比例 = 池的分配点数 / 总分配点数
用户奖励 = (用户在池中的份额) × (池的总奖励)
```

**Gas 估算**:
- deposit: ~100,000 gas
- withdraw: ~90,000 gas
- claim: ~70,000 gas

---

## 🔧 部署流程

### 1. 部署代币合约

```bash
forge script script/DeployTokens.s.sol --rpc-url $SEPOLIA_RPC_URL --broadcast --verify
```

部署的代币:
- RewardToken (DRT)
- TokenA (TKA)
- TokenB (TKB)

### 2. 部署核心协议合约

```bash
forge script script/DeployContracts.s.sol --rpc-url $SEPOLIA_RPC_URL --broadcast --verify
```

部署的合约:
- Swap (AMM + LP Token)
- StakePool
- Farm

### 3. 测试完整流程

```bash
forge script script/TestStakingFlow.s.sol --rpc-url $SEPOLIA_RPC_URL --broadcast
```

测试流程包括:
1. 添加流动性到 Swap
2. 获得 LP 代币
3. 质押 LP 到 StakePool
4. 领取奖励

---

## 🔗 已部署合约（Sepolia 测试网）

| 合约 | 地址 | Etherscan |
|------|------|-----------|
| RewardToken | `0xb09c7d0757Ed382E2E0F03477671307Dcf7cC30E` | [查看](https://sepolia.etherscan.io/address/0xb09c7d0757Ed382E2E0F03477671307Dcf7cC30E) |
| TokenA | `0x8a88b830915AEA048Ebf8340ACa47E21b8E342B4` | [查看](https://sepolia.etherscan.io/address/0x8a88b830915AEA048Ebf8340ACa47E21b8E342B4) |
| TokenB | `0x2b79645f2Be73db5C001397BA261489DD5D25294` | [查看](https://sepolia.etherscan.io/address/0x2b79645f2Be73db5C001397BA261489DD5D25294) |
| Swap | `0x6bc3531769f05ea1b99a92c8fb5eb557c3715801` | [查看](https://sepolia.etherscan.io/address/0x6bc3531769f05ea1b99a92c8fb5eb557c3715801) |
| StakePool | `0x1ad9af9efd7506666200b0748ce9761adf981417` | [查看](https://sepolia.etherscan.io/address/0x1ad9af9efd7506666200b0748ce9761adf981417) |
| Farm | `0x55cdf982652a9cbca0a738443d3b3ec73f6e2989` | [查看](https://sepolia.etherscan.io/address/0x55cdf982652a9cbca0a738443d3b3ec73f6e2989) |

---

## 🧪 使用 Cast 交互

### Swap 交互示例

```bash
# 1. 授权 Swap 合约使用 TokenA
cast send $TOKEN_A_ADDRESS "approve(address,uint256)" $SWAP_ADDRESS 1000000000000000000 --private-key $PRIVATE_KEY --rpc-url $SEPOLIA_RPC_URL

# 2. 添加流动性
cast send $SWAP_ADDRESS "addLiquidity(uint256,uint256,uint256,uint256,address,uint256)" 1000000000000000000 1000000000000000000 0 0 $YOUR_ADDRESS 9999999999 --private-key $PRIVATE_KEY --rpc-url $SEPOLIA_RPC_URL

# 3. 交换代币
cast send $SWAP_ADDRESS "swap(uint256,uint256,address)" 100000000000000000 0 $TOKEN_A_ADDRESS --private-key $PRIVATE_KEY --rpc-url $SEPOLIA_RPC_URL
```

### StakePool 交互示例

```bash
# 1. 授权 StakePool 使用 LP 代币（Swap 合约地址）
cast send $SWAP_ADDRESS "approve(address,uint256)" $STAKE_POOL_ADDRESS 1000000000000000000 --private-key $PRIVATE_KEY --rpc-url $SEPOLIA_RPC_URL

# 2. 质押 LP 代币
cast send $STAKE_POOL_ADDRESS "stake(uint256)" 100000000000000000 --private-key $PRIVATE_KEY --rpc-url $SEPOLIA_RPC_URL

# 3. 查询待领取奖励
cast call $STAKE_POOL_ADDRESS "earned(address)" $YOUR_ADDRESS --rpc-url $SEPOLIA_RPC_URL

# 4. 领取奖励
cast send $STAKE_POOL_ADDRESS "getReward()" --private-key $PRIVATE_KEY --rpc-url $SEPOLIA_RPC_URL
```

### Farm 交互示例

```bash
# 1. 查询池信息
cast call $FARM_ADDRESS "poolInfo(uint256)" 0 --rpc-url $SEPOLIA_RPC_URL

# 2. 存入 LP 代币到池 0
cast send $FARM_ADDRESS "deposit(uint256,uint256)" 0 100000000000000000 --private-key $PRIVATE_KEY --rpc-url $SEPOLIA_RPC_URL

# 3. 查询待领取奖励
cast call $FARM_ADDRESS "pendingReward(uint256,address)" 0 $YOUR_ADDRESS --rpc-url $SEPOLIA_RPC_URL

# 4. 领取奖励
cast send $FARM_ADDRESS "claim(uint256)" 0 --private-key $PRIVATE_KEY --rpc-url $SEPOLIA_RPC_URL
```

---

## 🛡️ 安全性

### 已实施的安全措施

- ✅ ReentrancyGuard 防重入攻击
- ✅ Ownable 访问控制
- ✅ SafeERC20 安全转账
- ✅ Checks-Effects-Interactions 模式
- ✅ 滑点保护（addLiquidity/removeLiquidity 的 min 参数）
- ✅ 截止时间保护（deadline 参数）

### ⚠️ 安全警告

这些合约仅用于教学目的，未经过正式审计。请勿在主网使用真实资金。

---

## 🎓 学习路径

### 初学者
1. 了解 ERC20 代币标准
2. 学习 Uniswap V2 AMM 原理
3. 理解流动性池和 LP 代币

### 进阶
1. 深入理解恒定乘积做市商（x * y = k）
2. 学习质押和挖矿机制
3. 掌握合约安全最佳实践

### 高级
1. 优化 Gas 费用
2. 实现复杂的奖励分配算法
3. 集成闪电贷等高级 DeFi 功能

---

## 📚 相关资源

- [Uniswap V2 白皮书](https://uniswap.org/whitepaper.pdf)
- [Foundry 文档](https://book.getfoundry.sh/)
- [OpenZeppelin 合约库](https://docs.openzeppelin.com/contracts/)
- [Solidity 文档](https://docs.soliditylang.org/)

---

## ❓ 常见问题

### Q: 如何获取测试网 ETH？
A: 访问 [Sepolia Faucet](https://sepoliafaucet.com/) 获取免费测试 ETH。

### Q: LP 代币是什么？
A: LP (Liquidity Provider) 代币代表您在流动性池中的份额。在我们的实现中，Swap 合约本身就是 LP 代币。

### Q: 如何计算我的奖励？
A: StakePool 奖励 = (您的质押量 / 总质押量) × 每区块奖励 × 区块数

### Q: Farm 和 StakePool 有什么区别？
A:
- **StakePool**: 单一质押池，简单直接
- **Farm**: 支持多个池，可以灵活配置不同池的奖励分配

---

## 📄 许可证

MIT License

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

## 📧 联系方式

如有问题或建议，请通过 GitHub Issues 联系我们。
