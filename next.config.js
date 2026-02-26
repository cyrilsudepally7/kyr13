/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost'],
  },
  async redirects() {
    return [
      // go.kyrscaling.com -> /contact
      {
        source: '/',
        has: [
          {
            type: 'host',
            value: 'go.kyrscaling.com',
          },
        ],
        destination: 'https://kyrscaling.com/contact',
        permanent: false,
      },
      // plinthos.kyrscaling.com -> /solutions/plinthos
      {
        source: '/',
        has: [
          {
            type: 'host',
            value: 'plinthos.kyrscaling.com',
          },
        ],
        destination: 'https://kyrscaling.com/solutions/plinthos',
        permanent: false,
      },
    ]
  },
}

module.exports = nextConfig
