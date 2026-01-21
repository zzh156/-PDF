import React from 'react';
import { Mail, Phone, Github, ExternalLink, MessageCircle } from 'lucide-react';

export default function Resume() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 shadow-lg">
      {/* Header */}
      <div className="border-b-2 border-gray-800 pb-3 mb-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">张臻昊</h1>
        <div className="flex flex-wrap gap-4 text-sm text-gray-700">
          <div className="flex items-center gap-1">
            <Phone className="w-4 h-4" />
            <span>15928854547</span>
          </div>
          <div className="flex items-center gap-1">
            <Mail className="w-4 h-4" />
            <span>zzh156624@gmail.com</span>
          </div>
          <div className="flex items-center gap-1">
            <MessageCircle className="w-4 h-4" />
            <span>Telegram: @zzh156624</span>
          </div>
          <div className="flex items-center gap-1">
            <Github className="w-4 h-4" />
            <a href="https://github.com/zzh156" className="text-blue-600 hover:underline">
              github.com/zzh156
            </a>
          </div>
        </div>
      </div>

      {/* Education */}
      <section className="mb-4">
        <h2 className="text-base font-bold text-gray-900 mb-2 border-b border-gray-300">教育背景</h2>
        <div className="flex justify-between items-start">
          <div>
            <div className="font-semibold text-sm">南京邮电大学 · 软件工程 · 本科</div>
            <div className="text-xs text-gray-600 mt-0.5">
              核心课程：数据结构与算法、计算机网络、操作系统
            </div>
          </div>
          <div className="text-xs text-gray-600 whitespace-nowrap">2022.09 - 2026.06</div>
        </div>
      </section>

      {/* Technical Skills */}
      <section className="mb-4">
        <h2 className="text-base font-bold text-gray-900 mb-2 border-b border-gray-300">技术栈</h2>
        <div className="text-xs">
          <span className="font-semibold">智能合约:</span> Solidity、Move · 
          <span className="font-semibold ml-2">前端:</span> React、ethers.js、web3.js、@solana/web3.js · 
          <span className="font-semibold ml-2">开发工具:</span> Hardhat、Foundry、Remix、Sui CLI
        </div>
      </section>

      {/* Work Experience */}
      <section className="mb-4">
        <h2 className="text-base font-bold text-gray-900 mb-2 border-b border-gray-300">工作经历</h2>
        <div>
          <div className="flex justify-between items-start mb-1">
            <div className="font-semibold text-sm">Web3 区块链公司 · 智能合约工程师</div>
            <div className="text-xs text-gray-600">2024.09 - 2025.07</div>
          </div>
          <ul className="text-xs space-y-0.5 ml-4 list-disc">
            <li>为 Polygon、BSC、Sui 开发 DeFi 核心合约(AMM、Swap、Staking)</li>
            <li>使用 React + ethers.js 开发 DApp 前端，优化交易流程，将用户操作步骤从 3 步减少到 1 步</li>
            <li>通过缓存 storage 变量减少 SLOAD 操作，将平均交易 Gas 成本降低 25%</li>
          </ul>
        </div>
      </section>

      {/* Projects */}
      <section className="mb-4">
        <h2 className="text-base font-bold text-gray-900 mb-2 border-b border-gray-300">项目经历</h2>
        
        <div className="mb-2.5">
          <div className="flex justify-between items-start mb-0.5">
            <div>
              <span className="font-semibold text-sm">Web3 Wallet - 多链非托管钱包</span>
              <a href="https://github.com/zzh156/web3-wallet" 
                 className="ml-2 text-blue-600 text-xs inline-flex items-center gap-1 hover:underline">
                GitHub <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="text-xs text-gray-600">2025.12 - 2026.01</div>
          </div>
          <ul className="text-xs space-y-0.5 ml-4 list-disc">
            <li>参考 OKX Web3 钱包架构，使用 React + ethers.js 构建支持 Ethereum/Polygon/BSC 的非托管钱包</li>
            <li>实现 BIP39/BIP44 标准的 HD 钱包派生，支持助记词导入和私钥管理，符合行业安全标准</li>
            <li>集成 ERC20 代币识别、余额查询、链上转账、交易历史等完整钱包功能，用户体验接近 Okx Wallet</li>
            <li>使用 AES-256 + IndexedDB 实现本地加密存储，通过密码学审查确保私钥不会明文暴露</li>
          </ul>
          <div className="text-xs text-gray-600 mt-0.5">
            技术栈: React、ethers.js、TypeScript、Web Crypto API、IndexedDB
          </div>
        </div>
        
        <div className="mb-2.5">
          <div className="flex justify-between items-start mb-0.5">
            <div>
              <span className="font-semibold text-sm">Seal DEX - Sui 链 DEX</span>
              <a href="https://github.com/zzh156/Sealprotocol" 
                 className="ml-2 text-blue-600 text-xs inline-flex items-center gap-1 hover:underline">
                Github <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="text-xs text-gray-600">2025.7 - 2025.9</div>
          </div>
          <ul className="text-xs space-y-0.5 ml-4 list-disc">
            <li>使用 Move 开发 Sui DEX，实现恒定乘积 AMM 和基于 tick 的 CLMM 集中流动性算法</li>
            <li>优化 tick 遍历算法和批量操作逻辑，将大额交易 Gas 消耗降低 40%，滑点控制在 0.5% 以内</li>
            <li>实施 Move 特有的所有权模型、能力系统和对象模型，避免重入攻击和整数溢出漏洞</li>
            <li>前端对接 Sui SDK 和 Mysten Labs 钱包标准，实现流畅的资产展示和交易确认流程</li>
          </ul>
          <div className="text-xs text-gray-600 mt-0.5">
            技术栈: Move、Sui SDK、React、TypeScript
          </div>
        </div>

        <div className="mb-2.5">
          <div className="flex justify-between items-start mb-0.5">
            <div>
              <span className="font-semibold text-sm">Coinease - EVM 代币工厂</span>
              <a href="https://github.com/zzh156/coinease" 
                 className="ml-2 text-blue-600 text-xs inline-flex items-center gap-1 hover:underline">
                GitHub <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="text-xs text-gray-600">2024.2 - 2024.02</div>
          </div>
          <ul className="text-xs space-y-0.5 ml-4 list-disc">
            <li>开发支持 Polygon/BSC/Ethereum 的代币部署平台，提供 ERC20/ERC721 等 10 种标准模板</li>
            <li>使用 Transparent Proxy 模式实现合约可升级性，支持安全补丁和功能迭代</li>
            <li>通过减少 storage 写入次数和使用 immutable 变量，将代币部署成本降低 30%</li>
            <li>集成反机器人、税收分配、黑名单等 DeFi 常用功能，被多个项目 fork 作为参考实现</li>
          </ul>
          <div className="text-xs text-gray-600 mt-0.5">
            技术栈: Solidity、Hardhat、OpenZeppelin、ethers.js
          </div>
        </div>

        <div className="mb-2">
          <div className="flex justify-between items-start mb-0.5">
            <div className="font-semibold text-sm">DeFi 协议开发</div>
            <div className="text-xs text-gray-600">2024.09 - 2025.07</div>
          </div>
          <ul className="text-xs space-y-0.5 ml-4 list-disc">
            <li>在 Polygon 和 BSC 开发 Staking 和 Swap 合约，实现滑点保护和 Gas 估算功能</li>
            <li>优化交易签名流程，将用户质押操作从 3 次签名简化为 1 次，降低 66% 的操作成本</li>
          </ul>
          <div className="text-xs text-gray-600 mt-0.5">
            技术栈: Solidity、React、web3.js
          </div>
        </div>
      </section>

      {/* Footer */}
      <div className="text-center text-xs text-gray-400 mt-4 pt-2 border-t border-gray-200">
        本简历内容真实有效 · 更新于 2026年1月
      </div>
    </div>
  );
}