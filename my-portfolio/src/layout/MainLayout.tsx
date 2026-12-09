import Navbar from "./Navbar";
import Footer from "./Footer";

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <main className="relative isolate min-h-screen w-full overflow-x-clip bg-[#fcfbfa] px-6 pb-16 pt-7 sm:px-10 lg:px-[5%]">

      {/* Original pastel gradient background */}
      
{/* Pastel gradient background */}
<div
  aria-hidden="true"
  className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[600px]"
  style={{
    background: `
      linear-gradient(
        to bottom,
        rgba(252, 251, 250, 0) 0%,
        rgba(252, 251, 250, 0.08) 35%,
        rgba(252, 251, 250, 0.65) 75%,
        #fcfbfa 100%
      ),
      linear-gradient(
        110deg,
        #fff0f8 0%,
        #f9e9fb 35%,
        #eeeaff 60%,
        #e6f4ff 100%
      )
    `,
  }}
/>


      {/* Page content */}
      <div className="relative z-10">
        <Navbar />

        {children}

        <Footer />
      </div>

    </main>
  );
}
