import { createRootRoute, createRoute, createRouter, RouterProvider, Outlet } from '@tanstack/react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Layout from './components/Layout';
import Home from './pages/Home';
import DomesticTours from './pages/DomesticTours';
import InternationalTours from './pages/InternationalTours';
import TourCategories from './pages/TourCategories';
import Contact from './pages/Contact';
import Bali from './pages/destinations/Bali';
import Bangkok from './pages/destinations/Bangkok';
import Thailand from './pages/destinations/Thailand';
import Maldives from './pages/destinations/Maldives';
import SriLanka from './pages/destinations/SriLanka';
import SouthKorea from './pages/destinations/SouthKorea';
import Japan from './pages/destinations/Japan';
import Singapore from './pages/destinations/Singapore';
import HongKong from './pages/destinations/HongKong';
import Dubai from './pages/destinations/Dubai';

const queryClient = new QueryClient();

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const domesticRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/domestic',
  component: DomesticTours,
});

const internationalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/international',
  component: InternationalTours,
});

const categoriesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/categories',
  component: TourCategories,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: Contact,
});

const baliRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/destinations/bali',
  component: Bali,
});

const bangkokRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/destinations/bangkok',
  component: Bangkok,
});

const thailandRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/destinations/thailand',
  component: Thailand,
});

const maldivesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/destinations/maldives',
  component: Maldives,
});

const sriLankaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/destinations/sri-lanka',
  component: SriLanka,
});

const southKoreaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/destinations/south-korea',
  component: SouthKorea,
});

const japanRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/destinations/japan',
  component: Japan,
});

const singaporeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/destinations/singapore',
  component: Singapore,
});

const hongKongRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/destinations/hong-kong',
  component: HongKong,
});

const dubaiRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/destinations/dubai',
  component: Dubai,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  domesticRoute,
  internationalRoute,
  categoriesRoute,
  contactRoute,
  baliRoute,
  bangkokRoute,
  thailandRoute,
  maldivesRoute,
  sriLankaRoute,
  southKoreaRoute,
  japanRoute,
  singaporeRoute,
  hongKongRoute,
  dubaiRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

export default App;
