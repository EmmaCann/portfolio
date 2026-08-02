"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const appointments = [
  { time: "09:00", initials: "GR", name: "Giulia R.", service: "Valutazione", status: "Confermato" },
  { time: "10:30", initials: "ML", name: "Marco L.", service: "Fisioterapia", status: "In attesa" },
  { time: "12:00", initials: "SP", name: "Sara P.", service: "Controllo", status: "Confermato" },
];

export function PortfolioDemo() {
  return (
    <div className="dashboard-shell">
      <div className="dashboard-top"><div className="dash-brand">e<span>/</span>care</div><div className="dash-user">EC</div></div>
      <Tabs defaultValue="agenda" className="dashboard-tabs">
        <TabsList aria-label="Sezioni della demo">
          <TabsTrigger value="agenda">Agenda</TabsTrigger>
          <TabsTrigger value="overview">Overview</TabsTrigger>
        </TabsList>
        <TabsContent value="agenda">
          <div className="dash-heading"><div><small>Lunedì, 2 agosto</small><h3>Buongiorno, Emma</h3></div><Button size="sm">+ Nuovo</Button></div>
          <div className="metrics"><div><small>Appuntamenti</small><strong>12</strong><span>+2 questa settimana</span></div><div><small>Completati</small><strong>8</strong><span>67% del totale</span></div><div><small>Ore pianificate</small><strong>9.5</strong><span>Oggi</span></div></div>
          <div className="appointment-list"><h4>Prossimi appuntamenti</h4>{appointments.map((row) => <div className="appointment" key={row.time}><time>{row.time}</time><i>{row.initials}</i><b>{row.name}</b><small>{row.service}</small><span className={row.status === "In attesa" ? "waiting" : ""}>{row.status}</span></div>)}</div>
        </TabsContent>
        <TabsContent value="overview">
          <div className="dash-heading"><div><small>Ultimi 7 giorni</small><h3>Panoramica attività</h3></div><Badge>+18%</Badge></div>
          <div className="chart-card"><h4>Sessioni settimanali</h4><div className="bars">{[42,65,54,88,72,48,62].map((height, index) => <div key={index}><i style={{height:`${height}%`}} /><small>{["L","M","M","G","V","S","D"][index]}</small></div>)}</div><p>Il giovedì è il giorno con maggiore attività.</p></div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
