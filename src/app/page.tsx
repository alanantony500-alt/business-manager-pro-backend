'use client';

import { 
  LayoutDashboard, 
  Users, 
  BadgeCheck, 
  ReceiptText, 
  BarChart3, 
  Bell, 
  Search,
  Banknote,
  Tag,
  Building2,
  Trophy,
  TrendingUp,
  MoreVertical,
  Plus,
  Hourglass
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import styles from './page.module.css';
import Image from 'next/image';

const data = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 7000 },
  { name: 'Wed', value: 6500 },
  { name: 'Thu', value: 12450 },
  { name: 'Fri', value: 9000 },
  { name: 'Sat', value: 10000 },
  { name: 'Sun', value: 13000 },
];

export default function Dashboard() {
  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.avatar}>
            <Image src="/next.svg" alt="User" width={32} height={32} style={{ opacity: 0.5 }} />
          </div>
          <span className={styles.brand}>Business Manager Pro</span>
        </div>
        
        <nav className={styles.nav}>
          <button className={`${styles.navItem} ${styles.active}`}>
            <LayoutDashboard size={16} /> Dashboard
          </button>
          <button className={styles.navItem}>
            <Users size={16} /> Customers
          </button>
          <button className={styles.navItem}>
            <BadgeCheck size={16} /> Staff
          </button>
          <button className={styles.navItem}>
            <ReceiptText size={16} /> Expenses
          </button>
          <button className={styles.navItem}>
            <BarChart3 size={16} /> Reports
          </button>
        </nav>

        <div className={styles.headerRight}>
          <button className={styles.iconBtn}>
            <Bell size={20} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className={styles.main}>
        <div className={styles.topSection}>
          <div className={styles.welcome}>
            <h1>Welcome back</h1>
            <p>Here's your high-level overview for today.</p>
          </div>
          <div className={styles.searchBox}>
            <Search size={16} className={styles.searchIcon} />
            <input type="text" placeholder="Quick search..." className={styles.searchInput} />
          </div>
        </div>

        {/* KPI Grid */}
        <div className={styles.kpiGrid}>
          <div className={styles.kpiCard}>
            <div className={styles.kpiHeader}>
              <span className={styles.kpiTitle}>Today Earnings</span>
              <Banknote size={16} className={styles.kpiIcon} />
            </div>
            <div className={styles.kpiValue}>$12,450</div>
            <div className={styles.kpiFooter}>
              <TrendingUp size={12} className={styles.positive} />
              <span className={styles.positive}>+14.5%</span>
            </div>
          </div>

          <div className={styles.kpiCard}>
            <div className={styles.kpiHeader}>
              <span className={styles.kpiTitle}>Today Commissions</span>
              <Tag size={16} className={styles.kpiIcon} />
            </div>
            <div className={styles.kpiValue}>$3,120</div>
            <div className={styles.kpiFooter}>
              <TrendingUp size={12} className={styles.positive} />
              <span className={styles.positive}>+5.2%</span>
            </div>
          </div>

          <div className={styles.kpiCard}>
            <div className={styles.kpiHeader}>
              <span className={styles.kpiTitle}>Total Earnings</span>
              <Building2 size={16} className={styles.kpiIcon} />
            </div>
            <div className={styles.kpiValue}>$145.2K</div>
            <div className={styles.kpiFooter}>
              <span className={styles.neutral}>🗓 This Month</span>
            </div>
          </div>

          <div className={styles.kpiCard}>
            <div className={styles.kpiHeader}>
              <span className={styles.kpiTitle}>Total Commissions</span>
              <Trophy size={16} className={styles.kpiIcon} />
            </div>
            <div className={styles.kpiValue}>$28.4K</div>
            <div className={styles.kpiFooter}>
              <span className={styles.neutral}>🗓 This Month</span>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className={styles.contentGrid}>
          {/* Main Chart */}
          <div className={styles.chartCard}>
            <div className={styles.chartHeader}>
              <span className={styles.chartTitle}>Daily Earnings Overview</span>
              <button className={styles.iconBtn}>
                <MoreVertical size={20} />
              </button>
            </div>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#a0a0a0', fontSize: 12 }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#a0a0a0', fontSize: 12 }}
                    tickFormatter={(value) => `${value / 1000}k`}
                  />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ backgroundColor: '#1c1c1c', border: '1px solid #2a2a2a', borderRadius: '8px', color: '#fff' }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.name === 'Thu' ? '#e53935' : '#404040'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Side Cards */}
          <div className={styles.sideCards}>
            <div className={styles.sideCard}>
              <div className={styles.sideCardLeft}>
                <span className={styles.sideCardTitle}>Net Profit</span>
                <span className={styles.sideCardValue}>$8,420</span>
              </div>
              <div className={styles.sideCardIcon}>
                <TrendingUp size={20} />
              </div>
            </div>

            <div className={styles.sideCard}>
              <div className={styles.sideCardLeft}>
                <span className={styles.sideCardTitle}>Today Expenses</span>
                <span className={styles.sideCardValue}>$1,105</span>
              </div>
              <div className={styles.sideCardIcon}>
                <ReceiptText size={20} />
              </div>
            </div>

            <div className={styles.sideCard}>
              <div className={styles.sideCardLeft}>
                <span className={styles.sideCardTitle}>Pending Payments</span>
                <span className={styles.sideCardValue}>12</span>
              </div>
              <div className={styles.sideCardIcon}>
                <Hourglass size={20} />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* FAB */}
      <button className={styles.fab}>
        <Plus size={24} />
      </button>
    </div>
  );
}
