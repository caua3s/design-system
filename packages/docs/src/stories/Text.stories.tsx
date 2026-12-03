import type { StoryObj, Meta } from '@storybook/react-vite'
import { Text, TextProps } from '@ignite-ui/react'
import { size } from 'polished'


export default {
    title: 'typography/Text',
    component: Text,

     args: {
         size: 'md',
         children: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Maiores fugiat, neque ex laboriosam deserunt illum quasi debitis qui doloribus ut optio nulla ad, cupiditate voluptate nam. Velit, pariatur nostrum. Dolore.',
     },
     argTypes: {
      size: {
            options: ['xxs','xs','sm','md','lg','xl','2xl','4xl','5xl','6xl','7xl','8xl','9xl'],
            control:{
                type: 'inline-radio',
            },
        },
     }
} as Meta<TextProps>

export const Primary: StoryObj<TextProps> = {
   
}

export const CustomTag: StoryObj<TextProps> = {
   args: {
    children: 'Strong text',
    as: 'strong',
   }
}
