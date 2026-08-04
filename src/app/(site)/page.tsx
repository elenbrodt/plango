import { Bounce, ToastContainer } from "react-toastify";
import { Header } from "../components/header";
import { MainContent } from "../components/mainContent";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center">
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      <Header />
      <main className="flex flex-1 w-full max-w-5xl flex-col items-center justify-between bg-foreground sm:items-start rounded-lg">
        <MainContent />
      </main>
    </div>
  );
}
