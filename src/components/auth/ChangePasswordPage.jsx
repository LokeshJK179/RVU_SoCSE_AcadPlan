// src/components/auth/ChangePasswordPage.jsx
import { useState } from "react";
import { useAuth } from "./AuthContext";
import { useRouter } from "../../context/RouterContext";
import { Card, Button, Title } from "../common";
import { C } from "../../styles/theme";

export function ChangePasswordPage() {
  const { user, updateUser } = useAuth();
  const { navigate } = useRouter();
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    const trimmedOtp = otp.trim();
    if (!/^\d{6}$/.test(trimmedOtp)) {
      setError("Please enter the 6-digit OTP sent to your college email ID.");
      return;
    }
    
    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      // Create updated user with passwordChanged = true
      const updatedUser = { 
        ...user, 
        password: newPassword, 
        passwordChanged: true 
      };
      
      // Update the user in AuthContext and localStorage
      updateUser(updatedUser);
      
      // Navigate to the appropriate dashboard
      const targetRoute = updatedUser.role === "admin" ? "admin" : 
                          updatedUser.role === "coordinator" ? "coordinator" : 
                          updatedUser.role === "faculty" ? "faculty" : 
                          updatedUser.role === "director" ? "director" : "student";
      
      localStorage.setItem('acadplan_route', targetRoute);
      navigate(targetRoute);
      
    } catch (err) {
      setError("Failed to update password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: "100vh", 
      background: C.bg, 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center",
      padding: 20
    }}>
      <Card padding="32px" hover={false} style={{ width: 420, maxWidth: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{
            width: 64,
            height: 64,
            borderRadius: 16,
            background: C.gradient.blue,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 24,
            fontWeight: 700,
            color: "#ffffff",
            margin: "0 auto 16px auto",
            boxShadow: C.shadow.lg,
          }}>AP</div>
          <Title level={2}>Change Password</Title>
          <p style={{ color: C.text.secondary, marginTop: 8 }}>
            Welcome {user?.name}! Enter the OTP sent to your institutional email and set a new password to continue.
          </p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label
              style={{
                color: C.text.secondary,
                fontSize: 13,
                display: "block",
                marginBottom: 6,
                fontWeight: 500,
              }}
            >
              One-Time Password (OTP) <span style={{ color: C.accent.red }}>*</span>
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6-digit OTP sent to your college email"
              required
              style={{
                width: "100%",
                background: C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: 10,
                padding: "10px 14px",
                color: C.text.primary,
                fontSize: 14,
                outline: "none",
                boxSizing: "border-box",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = C.accent.blue)}
              onBlur={(e) => (e.currentTarget.style.borderColor = C.border)}
            />
          </div>

          <div style={{ marginBottom: 16 }}>
            <label
              style={{
                color: C.text.secondary,
                fontSize: 13,
                display: "block",
                marginBottom: 6,
                fontWeight: 500,
              }}
            >
              New Password <span style={{ color: C.accent.red }}>*</span>
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={showNewPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password (min 6 characters)"
                required
                style={{
                  width: "100%",
                  background: C.surface,
                  border: `1px solid ${C.border}`,
                  borderRadius: 10,
                  padding: "10px 44px 10px 14px",
                  color: C.text.primary,
                  fontSize: 14,
                  outline: "none",
                  boxSizing: "border-box",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = C.accent.blue)}
                onBlur={(e) => (e.currentTarget.style.borderColor = C.border)}
              />
              <button
                type="button"
                onClick={() => setShowNewPassword((v) => !v)}
                style={{
                  position: "absolute",
                  right: 10,
                  top: "50%",
                  transform: "translateY(-50%)",
                  border: "none",
                  background: "none",
                  color: C.text.tertiary,
                  fontSize: 12,
                  cursor: "pointer",
                }}
              >
                {showNewPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label
              style={{
                color: C.text.secondary,
                fontSize: 13,
                display: "block",
                marginBottom: 6,
                fontWeight: 500,
              }}
            >
              Confirm New Password <span style={{ color: C.accent.red }}>*</span>
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                required
                style={{
                  width: "100%",
                  background: C.surface,
                  border: `1px solid ${C.border}`,
                  borderRadius: 10,
                  padding: "10px 44px 10px 14px",
                  color: C.text.primary,
                  fontSize: 14,
                  outline: "none",
                  boxSizing: "border-box",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = C.accent.blue)}
                onBlur={(e) => (e.currentTarget.style.borderColor = C.border)}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((v) => !v)}
                style={{
                  position: "absolute",
                  right: 10,
                  top: "50%",
                  transform: "translateY(-50%)",
                  border: "none",
                  background: "none",
                  color: C.text.tertiary,
                  fontSize: 12,
                  cursor: "pointer",
                }}
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>
          
          {error && (
            <div style={{ 
              padding: "12px", 
              background: C.accent.redBg, 
              border: `1px solid ${C.accent.red}`,
              borderRadius: 8, 
              color: C.accent.red, 
              fontSize: 13, 
              marginBottom: 20 
            }}>
              {error}
            </div>
          )}
          
          <Button 
            type="submit" 
            variant="primary" 
            fullWidth 
            size="lg"
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Password"}
          </Button>
        </form>
      </Card>
    </div>
  );
}