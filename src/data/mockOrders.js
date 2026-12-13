export const mockOrders = [
  {
    id: '22910',
    date: 'February 20, 2023',
    deliveryDate: 'February 24, 2023',
    status: 'Completed',
    total: 950,
    seller: 'Krasotka.Shop',
    items: [
      {
        id: 'p1',
        name: "Pink women's socks",
        image: '/img/1.jpg', // Fallback to existing image
        qty: 1,
        price: 150,
      },
      {
        id: 'p2',
        name: "Black suit",
        image: '/img/1.jpg',
        qty: 1,
        price: 500,
      },
      {
        id: 'p3',
        name: "Pink women's socks",
        image: '/img/1.jpg',
        qty: 1,
        price: 150,
      },
      {
        id: 'p4',
        name: "Black suit",
        image: '/img/1.jpg',
        qty: 1,
        price: 150,
      }
    ],
  },
  {
    id: '12980',
    date: 'February 20, 2023',
    deliveryDate: 'February 24, 2023',
    status: 'In processing',
    total: 150,
    seller: 'Easybuy.Shop',
    items: [
      {
        id: 'p1',
        name: "Pink women's socks",
        image: '/img/1.jpg',
        qty: 1,
        price: 150,
      }
    ],
  },
  {
    id: '12990',
    date: 'February 20, 2023',
    deliveryDate: 'February 24, 2023',
    status: 'In processing',
    total: 150,
    seller: 'Krasotka.Shop',
    items: [
      {
        id: 'p1',
        name: "Pink women's socks",
        image: '/img/1.jpg',
        qty: 1,
        price: 150,
      }
    ],
  },
  {
    id: '12991',
    date: 'February 20, 2023',
    deliveryDate: 'February 24, 2023',
    status: 'In processing',
    total: 150,
    seller: 'Krasotka.Shop',
    items: [
      {
        id: 'p1',
        name: "Pink women's socks",
        image: '/img/card-img.png',
        qty: 1,
        price: 150,
      }
    ],
  }
];
