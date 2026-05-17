import { Button } from "@/components/ui/button"
import { Power, Lock, MapPin, BellRing } from "lucide-react"

export default function Vehicle() {
  return (
    <div className="space-y-6">

      <h1 className="text-2xl font-bold">Vehicle Control Center</h1>

      {/* Vehicle Info */}
      <div className="bg-white p-4 rounded-xl shadow">
        <p>Mercedes Benz</p>
        <p>Plate: KDA 123A</p>
        <p>Engine: Running</p>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-2 gap-4">

        <Button className="bg-red-600 h-14">
          <Power className="w-4 h-4 mr-2" />
          Turn Off Engine
        </Button>

        <Button className="bg-orange-500 h-14">
          <Lock className="w-4 h-4 mr-2" />
          Immobilize
        </Button>

        <Button className="h-14">
          <MapPin className="w-4 h-4 mr-2" />
          Locate Vehicle
        </Button>

        <Button className="bg-yellow-500 h-14">
          <BellRing className="w-4 h-4 mr-2" />
          Trigger Alarm
        </Button>

      </div>

    </div>
  )
}