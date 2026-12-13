import Head from 'next/head'

export default function PageHead(props: { title: string }) {
  return (
    <Head>
      <title>{props.title}</title>
      <meta
        property="og:title"
        content="Andrey Gruzdev - Co-Founder & CTO at OpenOrange"
        key="title"
      />
      <meta
        name={'description'}
        content={'Andrey Gruzdev - Co-Founder & CTO at OpenOrange'}
      />
    </Head>
  )
}
