import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';


//ajeitar assim que criar o banco
export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  return true;
};
