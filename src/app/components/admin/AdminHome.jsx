import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { Avatar, AvatarFallback } from '@/app/components/ui/avatar';
import { Progress } from '@/app/components/ui/progress';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import {
  Users,
  UserCheck,
  UserX,
  Clock,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Briefcase,
  Building2,
  MoreHorizontal,
  ArrowRight
} from 'lucide-react';

export function AdminHome({ user }) {

  const orgStats = {
    totalEmployees: 156,
    presentToday: 142,
    onLeave: 8,
    absent: 6,
    avgAttendance: 91,
    pendingRequests: 23,
  };


  const weeklyData = [
    { day: 'Mon', present: 145, absent: 11, late: 5 },
    { day: 'Tue', present: 148, absent: 8, late: 2 },
    { day: 'Wed', present: 142, absent: 14, late: 6 },
    { day: 'Thu', present: 150, absent: 6, late: 3 },
    { day: 'Fri', present: 142, absent: 14, late: 8 },
  ];

  const departmentData = [
    { name: 'Engineering', value: 45, attendance: 94, color: '#3b82f6' },
    { name: 'Sales', value: 32, attendance: 88, color: '#10b981' },
    { name: 'Marketing', value: 28, attendance: 91, color: '#f59e0b' },
    { name: 'Operations', value: 25, attendance: 89, color: '#8b5cf6' },
    { name: 'HR', value: 15, attendance: 95, color: '#ec4899' },
    { name: 'Finance', value: 11, attendance: 92, color: '#06b6d4' },
  ];

  const recentAlerts = [
    { id: '1', type: 'absent', employee: 'John Smith', message: 'Absent for 3 consecutive days', severity: 'high', time: '2h ago' },
    { id: '2', type: 'late', employee: 'Mary Johnson', message: 'Late arrival pattern (5x this month)', severity: 'medium', time: '5h ago' },
    { id: '3', type: 'leave', employee: 'David Lee', message: 'Leave balance below threshold', severity: 'low', time: '1d ago' },
  ];

  const topPerformers = [
    { name: 'Emily Davis', avatar: 'ED', attendance: 100, department: 'Engineering' },
    { name: 'Rachel Green', avatar: 'RG', attendance: 98, department: 'Sales' },
    { name: 'Michael Chen', avatar: 'MC', attendance: 97, department: 'Engineering' },
    { name: 'Sarah Johnson', avatar: 'SJ', attendance: 96, department: 'Marketing' },
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <motion.div
      className="p-4 lg:p-8 max-w-7xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4" variants={itemVariants}>
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground mb-2">
            {getGreeting()}, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-600">{user.name.split(' ')[0]}</span>!
          </h1>
          <p className="text-muted-foreground text-lg">Organization-wide attendance & performance overview</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="hidden sm:flex">Download Report</Button>
          <Button className="bg-primary hover:bg-primary/90">View Dashboard</Button>
        </div>
      </motion.div>

      <motion.div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" variants={itemVariants}>
        {[
          { label: "Total Employees", value: orgStats.totalEmployees, icon: Building2, color: "text-blue-500", bg: "bg-blue-500/10", change: "+12% from last month", trend: "up" },
          { label: "Present Today", value: orgStats.presentToday, icon: UserCheck, color: "text-emerald-500", bg: "bg-emerald-500/10", change: `${((orgStats.presentToday / orgStats.totalEmployees) * 100).toFixed(0)}% Attendance`, trend: "neutral" },
          { label: "Absent Today", value: orgStats.absent, icon: UserX, color: "text-rose-500", bg: "bg-rose-500/10", change: "+2 from yesterday", trend: "down" },
          { label: "Pending Requests", value: orgStats.pendingRequests, icon: Clock, color: "text-amber-500", bg: "bg-amber-500/10", change: "Requires attention", trend: "warning" }
        ].map((stat, i) => (
          <Card key={i} className="border border-border/50 shadow-sm hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.bg}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                {stat.trend === 'up' ? <TrendingUp className="w-4 h-4 text-green-500" /> : stat.trend === 'down' ? <TrendingUp className="w-4 h-4 text-rose-500 rotate-180" /> : <AlertTriangle className="w-4 h-4 text-amber-500" />}
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  {stat.change}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8 mb-8">
        <motion.div className="lg:col-span-2" variants={itemVariants}>
          <Card className="border border-border/50 shadow-md h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="text-xl font-bold">Attendance Trends</CardTitle>
                <p className="text-sm text-muted-foreground">Weekly breakdown of presence vs absence</p>
              </div>
              <SelectComponent />
            </CardHeader>
            <CardContent className="pl-0">
              <div className="h-[350px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorPresent" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorAbsent" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="stroke-muted" />
                    <Tooltip
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                      itemStyle={{ color: 'hsl(var(--foreground))' }}
                    />
                    <Area type="monotone" dataKey="present" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorPresent)" />
                    <Area type="monotone" dataKey="absent" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorAbsent)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border border-border/50 shadow-md h-full flex flex-col">
            <CardHeader>
              <CardTitle>Department Distribution</CardTitle>
              <p className="text-sm text-muted-foreground">Headcount by department</p>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-center">
              <div className="h-[250px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={departmentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                      stroke="none"
                    >
                      {departmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                      itemStyle={{ color: 'hsl(var(--foreground))' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center text overlay could go here */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                    <span className="text-3xl font-bold block">{orgStats.totalEmployees}</span>
                    <span className="text-xs text-muted-foreground">Total</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 space-y-3">
                {departmentData.slice(0, 4).map((dept) => (
                  <div key={dept.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }}></div>
                      <span className="text-muted-foreground">{dept.name}</span>
                    </div>
                    <span className="font-semibold text-foreground">{dept.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <motion.div className="lg:col-span-2" variants={itemVariants}>
          <Card className="border border-border/50 shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <CardTitle className="text-xl font-bold">Recent Alerts</CardTitle>
              </div>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">View All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentAlerts.map((alert) => (
                  <div key={alert.id} className="flex items-start justify-between p-4 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors border border-transparent hover:border-border/50">
                    <div className="flex items-start gap-4">
                      <div className={`mt-1 w-2.5 h-2.5 rounded-full ${alert.severity === 'high' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]' : alert.severity === 'medium' ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]' : 'bg-blue-500'}`} />
                      <div>
                        <p className="font-medium text-foreground">{alert.employee}</p>
                        <p className="text-sm text-muted-foreground">{alert.message}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <Badge variant="outline" className={`${alert.severity === 'high' ? 'border-red-200 text-red-600 bg-red-50' : alert.severity === 'medium' ? 'border-amber-200 text-amber-600 bg-amber-50' : 'border-blue-200 text-blue-600 bg-blue-50'}`}>
                        {alert.severity.toUpperCase()}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground">{alert.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border border-border/50 shadow-md">
            <CardHeader>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <CardTitle className="text-xl font-bold">Top Performers</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-5">
                {topPerformers.map((performer, index) => (
                  <div key={performer.name} className="flex items-center gap-3">
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${index === 0 ? 'bg-yellow-100 text-yellow-700 ring-2 ring-yellow-200' : 'bg-secondary text-muted-foreground'}`}>
                      {index + 1}
                    </div>
                    <Avatar className="w-10 h-10 border border-border">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">{performer.avatar}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-foreground">{performer.name}</p>
                      <p className="text-xs text-muted-foreground">{performer.department}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-emerald-600">{performer.attendance}%</span>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="ghost" className="w-full mt-6 text-sm flex items-center gap-2 text-muted-foreground hover:text-foreground">
                View Performance Report <ArrowRight className="w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div className="mt-8" variants={itemVariants}>
        <h2 className="text-xl font-semibold text-foreground mb-4">Department Performance</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {departmentData.map((dept) => (
            <Card key={dept.name} className="border border-border/50 shadow-sm hover:shadow-md transition-all">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: dept.color }}></div>
                    {dept.name}
                  </h3>
                  <Users className="w-4 h-4 text-muted-foreground opacity-50" />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-foreground">{dept.value} <span className="text-xs font-normal text-muted-foreground">Staff</span></div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-emerald-600">{dept.attendance}%</div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wide">Attendance</div>
                    </div>
                  </div>
                  <Progress value={dept.attendance} className="h-2" indicatorClassName={`bg-[${dept.color}]`} style={{ '--progress-background': dept.color }} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function SelectComponent() {
  return (
    <select className="bg-transparent text-sm border-none focus:ring-0 text-muted-foreground font-medium cursor-pointer hover:text-foreground transition-colors">
      <option>This Week</option>
      <option>Last Week</option>
      <option>Last Month</option>
    </select>
  )
}
