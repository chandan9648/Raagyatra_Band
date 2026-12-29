import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { adminAuth, adminConfigured } from "@/lib/firebase/admin";
import AdminContent from "@/components/AdminContent";
export const dynamic="force-dynamic";
export default async function Dashboard(){const token=(await cookies()).get("raagyatra_admin")?.value;if(!token||!adminConfigured||!adminAuth)redirect("/admin/login");try{const claims=await adminAuth.verifySessionCookie(token,true);if(claims.admin!==true)redirect("/admin/login")}catch{redirect("/admin/login")}return <section className="admin-shell"><div className="container"><div className="eyebrow">TEAM RAAGYATRA / CONTENT STUDIO</div><h1>Welcome to the stage.</h1><p className="muted">Create, edit, publish and order the content shown on the website.</p><AdminContent/></div></section>}

