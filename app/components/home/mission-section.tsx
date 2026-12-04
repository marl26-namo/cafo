import Container from "../ui/container";
import { getContent } from "@/app/lib/db/content";
export default async function MissionSection() { const mission=await getContent("mission"); return <section className="bg-mist py-24 sm:py-32"><Container><h2 className="sr-only">Our mission</h2><p className="max-w-4xl text-3xl font-medium leading-snug tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.2]">{mission.text}</p></Container></section>; }
