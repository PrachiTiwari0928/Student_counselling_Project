
import { notFound } from "next/navigation";
import {
  GraduationCap,
  Phone,
  Mail,
  User,
  BookOpen,
  FileCheck,
  ClipboardList,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/adminNavbar";
import SeatAllotmentForm from "@/components/SeatAllotmentForm";
import Image from "next/image";
import ReceiptActionButtons from "@/components/ReceiptActionButtons";
import OfferLetterUpload from "@/components/OfferLetterUpload";


export default async function StudentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  const res = await fetch(`${BASE_URL}/api/students/${id}`, {
    cache: "no-store",
    next: { revalidate: 0 },
  });

  if (!res.ok) {
    return notFound();
  }

  const student = await res.json();



  return (
    <>
  <Navbar />

  <div className="min-h-screen p-6 sm:p-10 bg-gradient-to-br from-slate-50 via-indigo-50 to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
    <Card className="shadow-xl border border-border rounded-2xl max-w-4xl mx-auto backdrop-blur-sm bg-white/80 dark:bg-black/40">
      <CardHeader className="pb-4 border-b border-border">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="w-7 h-7 text-primary" />
          </div>
          <div>
            <CardTitle className="text-3xl font-bold">{student.name}</CardTitle>
            <p className="text-muted-foreground text-sm mt-1">
              Student Details Overview
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-8">

        {/* Basic Info Section */}
        <div className="space-y-3">
          <h2 className="font-semibold text-lg flex items-center gap-2 text-primary">
            <ClipboardList className="w-5 h-5" /> Basic Information
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <p className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-muted-foreground" /> {student.email}
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-muted-foreground" /> {student.phone}
            </p>
          </div>
        </div>

        <Separator />

        {/* Academic */}
        <div className="space-y-3">
          <h2 className="font-semibold text-lg flex items-center gap-2 text-primary">
            <GraduationCap className="w-5 h-5" /> Academic Status
          </h2>

          <div className="space-y-2">
            <p className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-muted-foreground" />
              1st Preference:
              <Badge className="ml-2">{student.branchChoice1}</Badge>
            </p>

            <p className="flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-muted-foreground" />
              Seat Allotted:
              {student.seatAllotted ? (
                <Badge className="ml-2 bg-green-100 text-green-800">
                  {student.seatAllotted}
                </Badge>
              ) : (
                <Badge className="ml-2 bg-yellow-100 text-yellow-700">
                  Not Allotted
                </Badge>
              )}
            </p>

            <p className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-muted-foreground" />
              Seat Accepted:
              {student.seatAccepted ? (
                <Badge className="ml-2 bg-green-100 text-green-700">Yes</Badge>
              ) : (
                <Badge className="ml-2 bg-red-100 text-red-600">No</Badge>
              )}
            </p>
          </div>
        </div>

        <Separator />

        {/* Receipt Section */}
        <div className="space-y-3">
          <h2 className="font-semibold text-lg flex items-center gap-2 text-primary">
            <FileCheck className="w-5 h-5" /> Payment Receipt
          </h2>

          <p className="flex items-center gap-2">
            Receipt Status:
            <Badge
              className={
                student.receiptStatus === "VERIFIED"
                  ? "bg-green-100 text-green-700"
                  : student.receiptStatus === "REJECTED"
                  ? "bg-red-100 text-red-700"
                  : "bg-yellow-100 text-yellow-700"
              }
            >
              {student.receiptStatus}
            </Badge>
          </p>

          {student.receiptUrl && (
            <div className="space-y-2">
              <Image
                src={student.receiptUrl}
                alt="Receipt"
                width={400}
                height={300}
                className="rounded-lg border shadow-md"
              />

              {student.receiptStatus === "PENDING" && (
                <ReceiptActionButtons studentId={student.id} />
              )}
            </div>
          )}

          {student.receiptStatus === "VERIFIED" && (
            <div className="pt-3">
              <OfferLetterUpload studentId={student.id} />
            </div>
          )}
        </div>

        <Separator />

        {/* Seat Allotment */}
        <div className="space-y-4">
          <h2 className="font-semibold text-lg flex items-center gap-2 text-primary">
            <ClipboardList className="w-5 h-5" />
            Allot Seat
          </h2>

          <SeatAllotmentForm studentId={student.id} />
        </div>
      </CardContent>
    </Card>
  </div>
</>

  );
}
