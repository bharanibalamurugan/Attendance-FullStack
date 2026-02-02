import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { Avatar, AvatarFallback } from '@/app/components/ui/avatar';
import {
  Users,
  UserCheck,
  Clock,
  TrendingUp,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Briefcase,
  LogIn,
  LogOut,
  MapPin,
  Fingerprint,
  MoreHorizontal,
  Coffee,
  ScanFace,
  Loader2
} from 'lucide-react';

export function ManagerHome({ user }) {
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [isOnBreak, setIsOnBreak] = useState(false);
  const [isScanningFace, setIsScanningFace] = useState(false);
  const [workDuration, setWorkDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(new Date());

  // New state for location
  const [location, setLocation] = useState(null);
  const [clockInTime, setClockInTime] = useState('--:--');
  const [clockOutTime, setClockOutTime] = useState('--:--');

  // Mock Data
  const teamStats = {
    totalEmployees: 12,
    present: 10,
    onLeave: 1,
    absent: 1,
    pendingRequests: 3
  };

  const recentRequests = [
    { id: 1, name: "Sarah Johnson", avatar: "SJ", type: "Casual Leave", reason: "Family function", status: "pending" },
    { id: 2, name: "Michael Chen", avatar: "MC", type: "Sick Leave", reason: "Not feeling well", status: "pending" },
    { id: 3, name: "Emily Davis", avatar: "ED", type: "Work From Home", reason: "Car breakdown", status: "approved" }
  ];

  const teamMembers = [
    { id: 1, name: "Sarah Johnson", avatar: "SJ", attendance: 96, status: "present" },
    { id: 2, name: "Michael Chen", avatar: "MC", attendance: 94, status: "leave" },
    { id: 3, name: "James Wilson", avatar: "JW", attendance: 92, status: "present" },
    { id: 4, name: "Lisa Anderson", avatar: "LA", attendance: 95, status: "present" },
  ];


  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      if (isClockedIn && !isOnBreak) {
        setWorkDuration(prev => prev + 1);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [isClockedIn, isOnBreak]);

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startClockInProcess = () => {
    setIsScanningFace(true);

    // Simulate Face Scan & Location Fetch
    setTimeout(() => {
      // Success after 2 seconds
      setIsScanningFace(false);
      handleClockIn();
    }, 2500);
  };

  const handleClockIn = () => {
    setIsClockedIn(true);
    setWorkDuration(0);
    setClockInTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

    // Simulated Location Fetch
    setLocation({
      lat: "37.7749",
      lng: "-122.4194",
      address: "San Francisco HQ (Verified)"
    });
  };

  const handleBreak = () => {
    setIsOnBreak(!isOnBreak);
  };

  const handleClockOut = () => {
    setIsClockedIn(false);
    setIsOnBreak(false);
    setClockOutTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  };

  const getGreeting = () => {
    const hour = currentTime.getHours();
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
      <motion.div className="mb-8" variants={itemVariants}>
        <h1 className="text-4xl font-bold tracking-tight text-foreground mb-2">
          {getGreeting()}, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-600">{user.name.split(' ')[0]}</span>! 👋
        </h1>
        <p className="text-muted-foreground text-lg">
          Manage your team's performance and attendance overview.
        </p>
      </motion.div>

      <motion.div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" variants={itemVariants}>
        {[
          { label: "Total Team", value: teamStats.totalEmployees, icon: Users, color: "text-blue-600", bg: "bg-blue-600/10", sub: "12 Active members" },
          { label: "Present Today", value: teamStats.present, icon: UserCheck, color: "text-green-600", bg: "bg-green-600/10", sub: `${((teamStats.present / teamStats.totalEmployees) * 100).toFixed(0)}% Attendance` },
          { label: "On Leave", value: teamStats.onLeave, icon: Briefcase, color: "text-amber-600", bg: "bg-amber-600/10", sub: "Scheduled leaves" },
          { label: "Pending Requests", value: teamStats.pendingRequests, icon: AlertCircle, color: "text-rose-600", bg: "bg-rose-600/10", sub: "Requires attention" }
        ].map((stat, i) => (
          <Card key={i} className="border border-border/50 shadow-sm hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.bg}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <TrendingUp className={`w-4 h-4 ${stat.color} opacity-50`} />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.sub}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        <motion.div className="lg:col-span-2 space-y-8" variants={itemVariants}>
          {/* Pending Requests Section */}
          <Card className="border border-border/50 shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-500" />
                Recent Requests
              </CardTitle>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">View All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentRequests.map((request) => (
                  <div key={request.id} className="flex items-center justify-between p-4 bg-muted/40 rounded-xl hover:bg-muted/60 transition-colors border border-transparent hover:border-border/50">
                    <div className="flex items-center space-x-4">
                      <Avatar className="w-10 h-10 border-2 border-background">
                        <AvatarFallback className="bg-primary/10 text-primary font-medium">{request.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-foreground">{request.name}</p>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <span className="font-medium text-foreground/80">{request.type}</span> • {request.reason}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {request.status === 'pending' ? (
                        <>
                          <Button size="sm" variant="outline" className="h-8 text-rose-600 hover:text-rose-700 hover:bg-rose-50 border-rose-200">Reject</Button>
                          <Button size="sm" className="h-8 bg-green-600 hover:bg-green-700 text-white shadow-sm">Approve</Button>
                        </>
                      ) : (
                        <Badge variant="secondary" className="bg-green-100 text-green-700">Approved</Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Team Status Section */}
          <Card className="border border-border/50 shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" />
                Team Status
              </CardTitle>
              <Button variant="ghost" size="icon"><MoreHorizontal className="w-5 h-5" /></Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teamMembers.map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-9 h-9">
                        <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">{member.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-foreground">{member.name}</p>
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-16 bg-secondary rounded-full overflow-hidden">
                            <div className="h-full bg-green-500 rounded-full" style={{ width: `${member.attendance}%` }}></div>
                          </div>
                          <span className="text-[10px] text-muted-foreground">{member.attendance}%</span>
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className={`${member.status === 'present' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}
                    >
                      {member.status === 'present' ? 'Online' : 'Away'}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          {/* Attendance Tracker Card */}
          <Card className="border-0 shadow-xl overflow-hidden relative bg-gradient-to-br from-card to-secondary/50 dark:from-slate-900 dark:to-slate-800">
            {/* Background Mesh Gradient */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[80px] -ml-20 -mb-20 pointer-events-none"></div>

            <CardContent className="p-8 relative z-10">
              {/* Face Scan Overlay */}
              <AnimatePresence>
                {isScanningFace && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-50 bg-background/95 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center"
                  >
                    <div className="relative mb-6">
                      <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping"></div>
                      <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center relative border-2 border-primary">
                        <ScanFace className="w-10 h-10 text-primary animate-pulse" />
                        <div className="absolute inset-0 border-t-2 border-primary/50 rounded-full animate-spin"></div>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Verifying Identity</h3>
                    <p className="text-muted-foreground">Please look at the camera...</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-col space-y-8">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-primary/10 rounded-xl">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">Attendance Tracker</h2>
                    <p className="text-muted-foreground text-sm">Track your daily work hours</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className={`p-4 rounded-xl border transition-all duration-300 ${isClockedIn ? 'bg-green-50/50 border-green-200 dark:bg-green-900/20 dark:border-green-800' : 'bg-card border-border hover:shadow-md'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-muted-foreground">Check In</span>
                    </div>
                    <p className="text-2xl font-bold text-foreground">{clockInTime}</p>
                    {isClockedIn && <Badge variant="outline" className="mt-2 text-xs border-green-200 text-green-700 bg-green-50">Active</Badge>}
                  </div>

                  <div className="p-4 rounded-xl bg-card border border-border hover:shadow-md transition-all duration-300">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-muted-foreground">Check Out</span>
                    </div>
                    <p className="text-2xl font-bold text-foreground">{clockOutTime}</p>
                  </div>
                </div>

                <div className="glass-panel p-4 rounded-xl flex items-center justify-between">
                  {location ? (
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                        <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Location Detected</p>
                        <p className="text-xs text-muted-foreground mt-0.5 font-mono">
                          {location.lat && location.lng ? `${location.lat}, ${location.lng}` : 'Fetching...'}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-3 opacity-50">
                      <div className="p-2 bg-secondary rounded-lg">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Location Pending</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Clock in to detect</p>
                      </div>
                    </div>
                  )}

                  {location && (
                    <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800">
                      GPS Active
                    </Badge>
                  )}
                </div>

                <div className="flex flex-col justify-center items-center relative pt-4">
                  {/* Circular Progress / Timer Visual */}
                  <motion.div
                    className="relative mb-8"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <div className={`w-48 h-48 rounded-full bg-card shadow-2xl flex items-center justify-center relative z-10 border-4 ${isOnBreak ? 'border-amber-400' : 'border-muted'}`}>
                      <div className="text-center">
                        <p className="text-4xl font-mono font-bold tracking-tighter text-foreground tabular-nums">
                          {formatDuration(workDuration)}
                        </p>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mt-1">
                          {isOnBreak ? 'Paused' : 'Duration'}
                        </p>
                      </div>
                    </div>
                    {/* Animated Rings */}
                    {isClockedIn && !isOnBreak && (
                      <>
                        <div className="absolute inset-0 rounded-full border-4 border-primary/20 animate-ping opacity-20"></div>
                        <div className="absolute inset-[-10px] rounded-full border border-primary/10 animate-spin-slow"></div>
                      </>
                    )}
                  </motion.div>

                  {!isClockedIn ? (
                    <Button
                      onClick={startClockInProcess}
                      className="w-full max-w-xs h-12 text-lg shadow-xl shadow-green-500/20 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    >
                      <LogIn className="w-5 h-5 mr-2" />
                      Clock In Now
                    </Button>
                  ) : (
                    <div className="flex gap-3 w-full max-w-xs">
                      <Button
                        onClick={handleBreak}
                        variant={isOnBreak ? "default" : "outline"}
                        className={`flex-1 h-12 ${isOnBreak ? 'bg-amber-500 hover:bg-amber-600 text-white border-transparent' : 'border-amber-500 text-amber-600 hover:bg-amber-50'}`}
                      >
                        <Coffee className="w-5 h-5 mr-2" />
                        {isOnBreak ? 'Resume' : 'Break'}
                      </Button>
                      <Button
                        onClick={handleClockOut}
                        variant="destructive"
                        className="flex-1 h-12 shadow-xl shadow-red-500/20"
                      >
                        <LogOut className="w-5 h-5 mr-2" />
                        Out
                      </Button>
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground mt-4 text-center max-w-xs">
                    {isClockedIn ? 'Don\'t forget to clock out before leaving.' : 'Face ID verification required for attendance.'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
