import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Lock, Key, Loader2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const AdminLoginPage = () => {
  const { signIn, sendOtp, verifyOtpAndSignIn } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [emailForOtp, setEmailForOtp] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    let timer;
    if (resendCooldown > 0) {
      timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const handlePasswordLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const email = e.target.email.value;
    const password = e.target.password.value;
    await signIn(email, password);
    setLoading(false);
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    const email = e.target.email.value;
    setEmailForOtp(email);

    const { error } = await sendOtp(email);
    if (!error) {
      toast({
        title: "OTP Sent!",
        description: "A one-time password has been sent to your email.",
      });
      setOtpSent(true);
      setResendCooldown(30);
    }
    setLoading(false);
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0) return;
    setLoading(true);
    const { error } = await sendOtp(emailForOtp);
    if (!error) {
      toast({
        title: "OTP Resent!",
        description: "A new one-time password has been sent.",
      });
      setResendCooldown(30);
    }
    setLoading(false);
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    const otp = e.target.otp.value;
    await verifyOtpAndSignIn(emailForOtp, otp);
    setLoading(false);
  };

  return (
    <>
      <Helmet>
        <title>CRM Login - Edulease EdTech</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="min-h-screen flex items-center justify-center bg-secondary p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
        >
          <Tabs defaultValue="password" className="w-[400px]">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="password">Password</TabsTrigger>
              <TabsTrigger value="otp">One-Time Password</TabsTrigger>
            </TabsList>
            <TabsContent value="password">
              <Card>
                <CardHeader>
                  <CardTitle>CRM Login</CardTitle>
                  <CardDescription>Enter your credentials to access the dashboard.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handlePasswordLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email-pw">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="email-pw" name="email" type="email" placeholder="admin@edulease.com" required className="pl-9" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="password" name="password" type="password" required className="pl-9" />
                      </div>
                    </div>
                    <Button type="submit" className="w-full" disabled={loading}>
                      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Sign In
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="otp">
              <Card>
                <CardHeader>
                  <CardTitle>OTP Login</CardTitle>
                  <CardDescription>
                    {otpSent ? `Enter the OTP sent to ${emailForOtp}.` : 'Enter your email to receive a one-time password.'}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {!otpSent ? (
                    <form onSubmit={handleSendOtp} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="email-otp">Email</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input id="email-otp" name="email" type="email" placeholder="admin@edulease.com" required className="pl-9" />
                        </div>
                      </div>
                      <Button type="submit" className="w-full" disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Send OTP
                      </Button>
                    </form>
                  ) : (
                    <form onSubmit={handleVerifyOtp} className="space-y-4">
                       <div className="space-y-2">
                        <Label htmlFor="otp">One-Time Password</Label>
                        <div className="relative">
                          <Key className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input id="otp" name="otp" type="text" inputMode="numeric" pattern="\d{6}" title="Enter 6-digit OTP" required className="pl-9" />
                        </div>
                      </div>
                      <Button type="submit" className="w-full" disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Verify & Sign In
                      </Button>
                       <div className="flex justify-between items-center">
                        <Button variant="link" size="sm" className="p-0 h-auto" onClick={() => setOtpSent(false)}>Back to email</Button>
                        <Button variant="link" size="sm" className="p-0 h-auto" onClick={handleResendOtp} disabled={resendCooldown > 0 || loading}>
                          {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend OTP'}
                        </Button>
                       </div>
                    </form>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </>
  );
};

export default AdminLoginPage;