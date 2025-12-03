export default function Home() {
  return (
    <div className="container py-12">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="text-6xl mb-6">💎</div>
          <h1 className="text-5xl font-bold tracking-tight mb-6 bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
            DeFi 协议平台
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            去中心化金融协议，提供 Swap、流动性池和收益farming功能
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="/swap"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
            >
              开始交易
            </a>
            <a
              href="/dashboard"
              className="px-6 py-3 border border-border rounded-lg hover:bg-accent transition-colors font-medium"
            >
              查看数据
            </a>
          </div>
        </div>

        {/* Core Features */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">核心功能</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <FeatureCard
              title="Swap"
              description="即时代币交换，基于AMM自动做市商机制"
              href="/swap"
              icon="🔄"
              features={['即时交换', '低滑点', '无需KYC']}
            />
            <FeatureCard
              title="Pool"
              description="提供流动性，赚取交易手续费"
              href="/pool"
              icon="💎"
              features={['添加流动性', '赚取手续费', '随时取出']}
            />
            <FeatureCard
              title="Farm"
              description="质押LP代币，赚取额外收益奖励"
              href="/farm"
              icon="🌾"
              features={['质押挖矿', '高收益率', '复利增长']}
            />
          </div>
        </div>

        {/* Technical Highlights */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">技术特点</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <TechCard
              title="智能合约安全"
              description="经过审计的Solidity智能合约，确保资金安全"
            />
            <TechCard
              title="去中心化架构"
              description="无需中心化服务器，完全链上运行"
            />
            <TechCard
              title="低Gas费用"
              description="优化的合约设计，降低交易成本"
            />
            <TechCard
              title="实时数据"
              description="实时查看流动性池、APY和交易数据"
            />
          </div>
        </div>

        {/* How to Use */}
        <div className="bg-accent/50 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-6">如何使用</h2>
          <div className="space-y-4">
            <Step number="1" title="连接钱包" description="点击右上角连接您的Web3钱包（MetaMask、WalletConnect等）" />
            <Step number="2" title="获取代币" description="确保钱包中有足够的ETH和代币用于交易" />
            <Step number="3" title="开始交易" description="在Swap页面进行代币交换，或在Pool页面添加流动性" />
            <Step number="4" title="Farming挖矿" description="将LP代币质押到Farm页面，赚取额外收益" />
          </div>
        </div>

        {/* Contract Info */}
        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>部署在 Sepolia 测试网</p>
          <p className="mt-2">
            <a href="https://sepolia.etherscan.io" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
              在 Etherscan 上查看合约
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

function FeatureCard({ title, description, href, icon, features }) {
  return (
    <a
      href={href}
      className="group relative overflow-hidden rounded-lg border p-6 hover:shadow-lg transition-all hover:border-primary"
    >
      <div className="flex flex-col gap-3">
        <div className="text-4xl mb-2">{icon}</div>
        <h3 className="font-semibold text-xl group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          {description}
        </p>
        <ul className="space-y-1">
          {features.map((feature, i) => (
            <li key={i} className="text-xs text-muted-foreground flex items-center gap-2">
              <span className="text-primary">✓</span>
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </a>
  )
}

function TechCard({ title, description }) {
  return (
    <div className="border rounded-lg p-4">
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}

function Step({ number, title, description }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
        {number}
      </div>
      <div>
        <h3 className="font-semibold mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}
