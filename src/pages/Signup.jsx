import { Link } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function Signup() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <Card className="w-full max-w-md shadow-xl">

        <CardHeader>
          <CardTitle className="text-2xl text-center">
            Create Account
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">

          <Input placeholder="Full Name" />

          <Input placeholder="Username" />

          <Input type="email" placeholder="Email" />

          <Input type="password" placeholder="Password" />

          <Input type="password" placeholder="Confirm Password" />

          <Button className="w-full">
            Create Account
          </Button>

          <p className="text-center text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 hover:underline"
            >
              Login
            </Link>
          </p>

        </CardContent>
      </Card>
    </div>
  )
}