import { NbMenuItem } from '@nebular/theme';

export const MENU_ITEMS: NbMenuItem[] = [

  {
    title: 'Users',
    icon: 'people-outline',
    link: '/pages/users',
  },
  {
    title: 'Rides',
    icon: 'car-outline',
    children: [
      {
        title: 'Create Ride',
        link: '/pages/rides/create-ride',
      },
      {
        title: ' Confirmed Rides',
        link: '/pages/rides/confirmed-rides',
      },
      {
        title: ' Ride History',
        link: '/pages/rides/ride-history',
      }
    ],
  },
  {
    title: 'Drivers',
    icon: 'people-outline',
    children: [
      {
        title: 'List',
        link: '/pages/drivers/list',
      },
      {
        title: ' Running request',
        link: '/pages/drivers/running-request',
      }
    ],
  },
  {
    title: 'Pricing',
    icon: 'pricetags-outline',
    children: [
      {
        title: 'Country',
        link: '/pages/pricing/country',
      },
      {
        title: ' City',
        link: '/pages/pricing/city',
      },
      {
        title: ' Vehicle type',
        link: '/pages/pricing/vehicle-type',
      },    {
        title: '  Vehicle Pricing',
        link: '/pages/pricing/vehicle-pricing',
      }
    ],
  },
  {
    title: 'Settings',
    icon: 'settings-2-outline',
    link: '/pages/users',
  },
  {
    title: 'Miscellaneous',
    icon: 'shuffle-2-outline',
    children: [
      {
        title: '404',
        link: '/pages/miscellaneous/404',
      },
    ],
  },
  {
    title: 'Auth',
    icon: 'lock-outline',
    children: [
      {
        title: 'Login',
        link: '/auth/login',
      },
      {
        title: 'Register',
        link: '/auth/register',
      },
      {
        title: 'Request Password',
        link: '/auth/request-password',
      },
      {
        title: 'Reset Password',
        link: '/auth/reset-password',
      },
    ],
  },
];
