import { useState } from 'react';

import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Switch } from '@/app/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import { Clock, Calendar, Globe, Building, MapPin, Fingerprint, Shield } from 'lucide-react';

export function SystemSettings({ user }) {
  const [workingHours, setWorkingHours] = useState({
    startTime: '09:00',
    endTime: '18:00',
    lateThreshold: '09:15',
  });

  const [holidays, setHolidays] = useState([
    { id: '1', date: '2026-01-01', name: 'New Year\'s Day' },
    { id: '2', date: '2026-07-04', name: 'Independence Day' },
    { id: '3', date: '2026-12-25', name: 'Christmas Day' },
  ]);

  const [newHoliday, setNewHoliday] = useState({ date: '', name: '' });

  const [settings, setSettings] = useState({
    geofencing: true,
    biometric: true,
    autoClockOut: true,
    overtimeTracking: true,
    weeklyOff: ['Saturday', 'Sunday'],
  });

  const handleAddHoliday = () => {
    if (newHoliday.date && newHoliday.name) {
      setHolidays([...holidays, { id: (holidays.length + 1).toString(), ...newHoliday }]);
      setNewHoliday({ date: '', name: '' });
    }
  };

  const handleDeleteHoliday = (id) => {
    setHolidays(holidays.filter(h => h.id !== id));
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">System Setup</h1>
        <p className="text-slate-600">Configure shifts, holidays, and system preferences</p>
      </div>

      <Tabs defaultValue="shifts" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="shifts">Shifts & Hours</TabsTrigger>
          <TabsTrigger value="holidays">Holidays</TabsTrigger>
          <TabsTrigger value="location">Location & Geofencing</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
        </TabsList>

        <TabsContent value="shifts">
          <div className="max-w-3xl space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <span>Working Hours</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="start-time">Start Time</Label>
                    <Input
                      id="start-time"
                      type="time"
                      value={workingHours.startTime}
                      onChange={(e) => setWorkingHours({ ...workingHours, startTime: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="end-time">End Time</Label>
                    <Input
                      id="end-time"
                      type="time"
                      value={workingHours.endTime}
                      onChange={(e) => setWorkingHours({ ...workingHours, endTime: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="late-threshold">Late Threshold</Label>
                    <Input
                      id="late-threshold"
                      type="time"
                      value={workingHours.lateThreshold}
                      onChange={(e) => setWorkingHours({ ...workingHours, lateThreshold: e.target.value })}
                    />
                  </div>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-900 mb-2">
                    <span className="font-medium">Current Schedule:</span> {workingHours.startTime} - {workingHours.endTime}
                  </p>
                  <p className="text-xs text-blue-700">
                    Employees arriving after {workingHours.lateThreshold} will be marked as late
                  </p>
                </div>

                <Button className="bg-blue-600 hover:bg-blue-700">
                  Save Working Hours
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <span>Weekly Offs</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => (
                    <div key={day} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <span className="text-sm font-medium text-slate-900">{day}</span>
                      <Switch
                        checked={settings.weeklyOff.includes(day)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSettings({ ...settings, weeklyOff: [...settings.weeklyOff, day] });
                          } else {
                            setSettings({ ...settings, weeklyOff: settings.weeklyOff.filter(d => d !== day) });
                          }
                        }}
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="holidays">
          <div className="max-w-3xl space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Add Holiday</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-4">
                  <div className="flex-1 space-y-2">
                    <Label htmlFor="holiday-date">Date</Label>
                    <Input
                      id="holiday-date"
                      type="date"
                      value={newHoliday.date}
                      onChange={(e) => setNewHoliday({ ...newHoliday, date: e.target.value })}
                    />
                  </div>
                  <div className="flex-1 space-y-2">
                    <Label htmlFor="holiday-name">Holiday Name</Label>
                    <Input
                      id="holiday-name"
                      placeholder="e.g., New Year's Day"
                      value={newHoliday.name}
                      onChange={(e) => setNewHoliday({ ...newHoliday, name: e.target.value })}
                    />
                  </div>
                  <div className="flex items-end">
                    <Button onClick={handleAddHoliday} className="bg-blue-600 hover:bg-blue-700">
                      Add
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Scheduled Holidays</CardTitle>
              </CardHeader>
              <CardContent>
                {holidays.length === 0 ? (
                  <div className="text-center py-12 text-slate-500">
                    <Calendar className="w-12 h-12 mx-auto mb-3 opacity-20" />
                    <p className="text-sm">No holidays scheduled</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {holidays.map((holiday) => (
                      <div key={holiday.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                        <div>
                          <p className="font-medium text-slate-900">{holiday.name}</p>
                          <p className="text-sm text-slate-600">
                            {new Date(holiday.date).toLocaleDateString('en-US', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteHoliday(holiday.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="location">
          <div className="max-w-3xl space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <span>Office Locations</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="office-name">Office Name</Label>
                  <Input id="office-name" placeholder="Head Office" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" placeholder="123 Main St, City, State" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="latitude">Latitude</Label>
                    <Input id="latitude" placeholder="37.7749" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="longitude">Longitude</Label>
                    <Input id="longitude" placeholder="-122.4194" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="radius">Geofence Radius (meters)</Label>
                  <Input id="radius" type="number" placeholder="100" />
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Add Location
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Configured Locations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium text-slate-900">Head Office</p>
                        <p className="text-sm text-slate-600">123 Main St, San Francisco, CA</p>
                      </div>
                      <Button variant="ghost" size="sm" className="text-red-600">Remove</Button>
                    </div>
                    <div className="flex items-center space-x-4 text-xs text-slate-600">
                      <span>Radius: 100m</span>
                      <span>•</span>
                      <span>Coordinates: 37.7749, -122.4194</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="preferences">
          <div className="max-w-3xl space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Fingerprint className="w-5 h-5 text-blue-600" />
                  <span>Attendance Settings</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="font-medium text-slate-900">Geofencing</p>
                    <p className="text-sm text-slate-600">
                      Require employees to be at office location
                    </p>
                  </div>
                  <Switch
                    checked={settings.geofencing}
                    onCheckedChange={(checked) => setSettings({ ...settings, geofencing: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="font-medium text-slate-900">Biometric Verification</p>
                    <p className="text-sm text-slate-600">
                      Enable Face ID for attendance
                    </p>
                  </div>
                  <Switch
                    checked={settings.biometric}
                    onCheckedChange={(checked) => setSettings({ ...settings, biometric: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="font-medium text-slate-900">Auto Clock Out</p>
                    <p className="text-sm text-slate-600">
                      Automatically clock out at end of shift
                    </p>
                  </div>
                  <Switch
                    checked={settings.autoClockOut}
                    onCheckedChange={(checked) => setSettings({ ...settings, autoClockOut: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="font-medium text-slate-900">Overtime Tracking</p>
                    <p className="text-sm text-slate-600">
                      Track and record overtime hours
                    </p>
                  </div>
                  <Switch
                    checked={settings.overtimeTracking}
                    onCheckedChange={(checked) => setSettings({ ...settings, overtimeTracking: checked })}
                  />
                </div>

                {settings.biometric && (
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <Shield className="w-5 h-5 text-blue-700 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-blue-900 mb-1">Biometric Privacy</p>
                        <p className="text-xs text-blue-700">
                          All biometric data is encrypted and stored securely in compliance with privacy regulations.
                          Data is used solely for attendance verification.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <Button className="bg-blue-600 hover:bg-blue-700">
                  Save Preferences
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Building className="w-5 h-5 text-blue-600" />
                  <span>Organization Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="org-name">Organization Name</Label>
                  <Input id="org-name" defaultValue="Acme Corporation" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select defaultValue="pst">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pst">Pacific Standard Time (PST)</SelectItem>
                      <SelectItem value="est">Eastern Standard Time (EST)</SelectItem>
                      <SelectItem value="cst">Central Standard Time (CST)</SelectItem>
                      <SelectItem value="mst">Mountain Standard Time (MST)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date-format">Date Format</Label>
                  <Select defaultValue="mdy">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
                      <SelectItem value="dmy">DD/MM/YYYY</SelectItem>
                      <SelectItem value="ymd">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Update Organization
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
