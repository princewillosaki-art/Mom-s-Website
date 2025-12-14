import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useCart } from "@/hooks/useCart";
import Index from "./pages/Index";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    cartItemsCount,
  } = useCart();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="flex flex-col min-h-screen">
            <Navbar cartItemsCount={cartItemsCount} />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Index onAddToCart={addToCart} />} />
                <Route path="/products" element={<Products onAddToCart={addToCart} />} />
                <Route
                  path="/cart"
                  element={
                    <Cart
                      cart={cart}
                      onUpdateQuantity={updateQuantity}
                      onRemoveFromCart={removeFromCart}
                      cartTotal={cartTotal}
                    />
                  }
                />
                <Route
                  path="/checkout"
                  element={
                    <Checkout
                      cart={cart}
                      cartTotal={cartTotal}
                      onClearCart={clearCart}
                    />
                  }
                />
                <Route path="/about" element={<About />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
