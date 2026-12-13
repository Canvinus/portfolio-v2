import { Center, Link } from '@chakra-ui/react'

import DefaultTooltip from './DefaultTooltip'

// The OpenOrange ring, as in the favicon on openorange.ai, on a white disc
// so it sits in the same row as the other social icons.
export default function OpenOrangeLogo(props: { url: string; label: string }) {
  return (
    <DefaultTooltip label={props.label}>
      <Center zIndex={20}>
        <Link href={props.url} target={'_blank'} aria-label={props.label}>
          <svg
            width={26}
            height={26}
            viewBox={'0 0 1000 1000'}
            role={'img'}
            style={{ display: 'block' }}
          >
            <circle cx={500} cy={500} r={500} fill={'white'} />
            <g transform={'translate(200 200) scale(0.6)'}>
              <path
                fill={'#D6561A'}
                fillRule={'evenodd'}
                d={
                  'M 1000 500 A 500 500 0 1 0 0 500 A 500 500 0 1 0 1000 500 Z ' +
                  'M 920 500 A 420 420 0 1 0 80 500 A 420 420 0 1 0 920 500 Z'
                }
              />
            </g>
          </svg>
        </Link>
      </Center>
    </DefaultTooltip>
  )
}
