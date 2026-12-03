import type { StoryObj, Meta } from '@storybook/react-vite'
import { Heading, HeadingProps } from '@ignite-ui/react'


export default {
    title: 'typography/Heading',
    component: Heading,

     args: {
        children: 'Custom title',
        size: 'md',
     },
     argTypes: {
      size: {
            options: ['sm','md','lg','2xl','3xl','4xl','5xl','6xl'],
            control:{
                type: 'inline-radio',
            },
        },
     }
} as Meta<HeadingProps>

export const Primary: StoryObj<HeadingProps> = {
   
}

export const CustomTag: StoryObj<HeadingProps> = {
   args: {
    children: 'H1 heading',
    as: 'h1',
   },
   parameters: {
    docs: {
        descrption: {
            story: 'por padrão o heading sempre sera um `h2`, mas podemos alterar isso com a propriedade `as`.'
        }
    }
   }
}
