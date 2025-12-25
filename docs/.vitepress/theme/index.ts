import DefaultTheme from 'vitepress/theme'
import './style.css'
import { h } from 'vue'

export default {
  ...DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      // We can inject slots here if needed, but for now just wrapping is enough 
      // The CSS transition on .Layout or similar classes will be handled globally
    })
  },
  enhanceApp({ app, router, siteData }: { app: any, router: any, siteData: any }) {
    // Register global transition hooks if we wanted JS control, but CSS is preferred
  }
}
