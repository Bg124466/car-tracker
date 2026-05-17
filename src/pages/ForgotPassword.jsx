import { Link } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function ForgotPassword() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <Card className="w-full max-w-md shadow-xl">

        <CardHeader>
          <CardTitle className="text-2xl text-center">
            Reset Password
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">

          <Input type="email" placeholder="Enter your email" />

          <Button className="w-full">
            Send Reset Link
          </Button>

          <p className="text-center text-sm">
            <Link
              to="/login"
              className="text-blue-600 hover:underline"
            >
              Back to Login
            </Link>
          </p>

        </CardContent>
      </Card>
      
    </div>
         


  )
}