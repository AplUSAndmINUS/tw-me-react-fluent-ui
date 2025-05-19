import { useLocation } from 'react-router-dom';

import { ROUTES } from '../../../../routing/constants';

const useGetPageTitle = () => {
  const { pathname } = useLocation();

  // Find the route with an exact path match
  const matchedRoute = ROUTES.find((routeObj) => {
    const path = routeObj.path === '' ? '/' : `/${routeObj.path}`;
    return pathname === path;
  });

  // Return the name of the matched route or default to 'home'
  return matchedRoute?.name || 'home';
};

export default useGetPageTitle;
