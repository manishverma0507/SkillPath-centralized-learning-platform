import { LoginForm } from "@/components/auth/login-form"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black font-montserrat text-primary mb-2">SkillPath</h1>
          <p className="text-muted-foreground font-open-sans">Your Learning Progress Tracker</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
