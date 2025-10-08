import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowLeft, Send, Building2 } from "lucide-react";
import { Button, Input, Label, Card } from "../../components/ui";

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle password reset logic here
    console.log("Password reset for:", email);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-primary-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex items-center justify-center p-4">
      {/* Animated background */}
      <div className="fixed inset-0 opacity-30 dark:opacity-20 pointer-events-none">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-primary-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute top-0 -right-4 w-96 h-96 bg-accent-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-400 mb-4"
          >
            <Building2 className="h-8 w-8 text-custom-blue" />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-custom-blue mb-2">
            Reset Password
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            We'll send you instructions to reset your password
          </p>
        </div>

        {/* Forgot Password Card */}
        <Card className="backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 border-gray-200/50 dark:border-slate-700/50">
          <div className="p-6">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email Field */}
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@hospital.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-11"
                      required
                    />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                    Enter the email address associated with your account
                  </p>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="primary"
                  className="w-full py-3 text-base font-semibold"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Send Reset Link
                </Button>

                {/* Back to Login */}
                <Button
                  type="button"
                  variant="ghost"
                  className="w-full py-3 text-base"
                  onClick={() => window.history.back()}
                >
                  <ArrowLeft className="h-5 w-5 mr-2" />
                  Back to Login
                </Button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/20 mx-auto mb-4 flex items-center justify-center">
                  <Send className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-custom-blue mb-2">
                  Check Your Email
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  We've sent password reset instructions to:
                  <br />
                  <strong className="text-gray-900 dark:text-gray-100">{email}</strong>
                </p>
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={() => window.history.back()}
                >
                  <ArrowLeft className="h-5 w-5 mr-2" />
                  Back to Login
                </Button>
              </motion.div>
            )}
          </div>
        </Card>

        <p className="text-center mt-4 text-xs text-gray-500 dark:text-gray-500">
          © 2025 MediCare HMS. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
};

