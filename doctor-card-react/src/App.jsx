import DoctorCard from "./components/doctor/DoctorCard";
import { doctorData } from "./data/mockDoctor";

export default function App() {
  return (
    <main className="min-h-screen bg-[#E9ECF2] flex items-center justify-center p-4">
      <DoctorCard doctor={doctorData} />
    </main>
  );
}