import type { Metadata } from "next"
import FunnelTemplate from "@/app/(website)/funnel-vorlage/ui/FunnelTemplate"
import { getActiveTippgeberProfileByUserId } from "@/lib/tippgeber/service"
import PartnerLegalFooter from "./PartnerLegalFooter"

export const metadata: Metadata = { title: "Kreditanfrage über einen Partner", robots: { index: false, follow: false } }

export default async function PartnerLeadPage({ params }: { params: Promise<{ partnerId: string }> }) {
  const { partnerId } = await params
  const partner = await getActiveTippgeberProfileByUserId(partnerId)
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <FunnelTemplate variant="kreditanfrage" eyebrow={partner?.company_name ?? "SEPANA"}
        heading="Finanzierung anfragen" description="Erzählen Sie uns von Ihrem Vorhaben."
        partnerId={partner?.user_id ?? null} partnerName={partner?.company_name ?? null} partnerLogoPath={partner?.logo_path ?? null} />
      <PartnerLegalFooter />
    </main>
  )
}
