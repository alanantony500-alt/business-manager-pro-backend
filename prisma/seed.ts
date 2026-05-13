import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Clear existing
  await prisma.earning.deleteMany()
  await prisma.commission.deleteMany()
  await prisma.expense.deleteMany()
  await prisma.payment.deleteMany()
  await prisma.customer.deleteMany()
  await prisma.staff.deleteMany()

  // Seed Customers
  await prisma.customer.createMany({
    data: [
      { name: 'Sarah Jenkins', email: 'sarah.j@example.com', phone: '555-0101', status: 'Active' },
      { name: 'Marcus Cole', email: 'marcus.c@example.com', phone: '555-0102', status: 'Active' },
      { name: 'Elena Rodriguez', email: 'elena.r@example.com', phone: '555-0103', status: 'Inactive' },
    ]
  })

  // Seed Staff
  await prisma.staff.createMany({
    data: [
      { name: 'David Kim', role: 'Manager', status: 'Active' },
      { name: 'Jessica Alba', role: 'Sales Rep', status: 'Active' },
      { name: 'Michael Chen', role: 'Support Agent', status: 'Active' },
    ]
  })

  const today = new Date()
  
  // Seed Earnings for the past 7 days (mocking Mon-Sun)
  const earningAmounts = [4000, 7000, 6500, 12450, 9000, 10000, 13000]
  for (let i = 0; i < 7; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() - (6 - i))
    await prisma.earning.create({
      data: {
        amount: earningAmounts[i],
        date: d,
        description: `Daily earning for day ${i}`,
      }
    })
  }

  // Seed some commissions
  await prisma.commission.create({
    data: { amount: 3120, date: today, description: 'Today commission' }
  })
  
  // Seed expense
  await prisma.expense.create({
    data: { amount: 1105, date: today, category: 'General', description: 'Today expense' }
  })

  // Seed payments
  for (let i = 0; i < 12; i++) {
    await prisma.payment.create({
      data: { amount: 500, dueDate: new Date(today.getTime() + 86400000 * (i+1)), status: 'pending' }
    })
  }

  console.log('Seeding finished.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
