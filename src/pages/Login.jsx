import { Link } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <Card className="w-full max-w-md shadow-xl">

        <CardHeader>
          <CardTitle className="text-2xl text-center">
            Login
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">

          <Input placeholder="Email or Username" />

          <Input type="password" placeholder="Password" />

          <div className="text-right text-sm">
            <Link
              to="/forgot-password"
              className="text-blue-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <Button className="w-full">
            Login
          </Button>

          <p className="text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link
              to="/signup"
              className="text-blue-600 hover:underline"
            >
              Create Account
            </Link>
          </p>

        </CardContent>
      </Card>
    </div>
  )
}