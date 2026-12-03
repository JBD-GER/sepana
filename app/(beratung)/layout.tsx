import Footer from "./components/Footer"
import Header from "./components/Header"
import "./website.css"

export default function WebsiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="advice-site">
      <Header />
      <main id="inhalt">{children}</main>
      <Footer />
    </div>
  )
}
