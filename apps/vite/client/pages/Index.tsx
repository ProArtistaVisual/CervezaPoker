import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { AppHeader } from "../components/poker/AppHeader"
import { BottomNav } from "../components/poker/BottomNav"
import { HistoryView } from "../components/poker/HistoryView"
import { HomeView } from "../components/poker/HomeView"
import { PrizesView } from "../components/poker/PrizesView"
import { ProfileView } from "../components/poker/ProfileView"
import { RegisterView } from "../components/poker/RegisterView"
import { useCapsStore, type Tab } from "../lib/caps"

export default function Index() {
  const store = useCapsStore()
  const [tab, setTab] = useState<Tab>("inicio")

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [tab])

  return (
    <main className="min-h-screen bg-background text-foreground" data-oid="edbc040ca8" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="relative mx-auto min-h-screen max-w-[440px] overflow-x-clip bg-background" data-oid="3ad520d62e">
        <AppHeader total={store.total} onPoints={() => setTab("premios")} />
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} data-oid="39a03c79d5" data-oid-text-editable="false" data-oid-text-source="expression:aada5ef10283|expression:2fb45cd1787c|expression:f5f2707f857e|expression:baa6409daaa8|expression:f339cc3f667b">
            {tab === "inicio" && <HomeView total={store.total} onRegister={() => setTab("registrar")} onPrizes={() => setTab("premios")} />}
            {tab === "registrar" && <RegisterView add={store.add} entries={store.entries} />}
            {tab === "premios" && <PrizesView total={store.total} />}
            {tab === "historial" && <HistoryView entries={store.entries} total={store.total} remove={store.remove} />}
            {tab === "perfil" && <ProfileView total={store.total} count={store.entries.length} />}
          </motion.div>
        </AnimatePresence>
        <BottomNav tab={tab} onChange={setTab} />
      </div>
    </main>
  )
}
