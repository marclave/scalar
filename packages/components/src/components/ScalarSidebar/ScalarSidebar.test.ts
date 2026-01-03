import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import ScalarSidebar from './ScalarSidebar.vue'

describe('ScalarSidebar', () => {
  it('renders correctly', () => {
    const wrapper = mount(ScalarSidebar)
    expect(wrapper.exists()).toBe(true)
  })

  it('renders as an aside element', () => {
    const wrapper = mount(ScalarSidebar)
    expect(wrapper.element.tagName).toBe('ASIDE')
  })

  it('applies default styling classes', () => {
    const wrapper = mount(ScalarSidebar)
    const aside = wrapper.find('aside')

    expect(aside.classes()).toContain('flex')
    expect(aside.classes()).toContain('flex-col')
    expect(aside.classes()).toContain('border-r')
    expect(aside.classes()).toContain('bg-sidebar-b-1')
    expect(aside.classes()).toContain('border-sidebar-border')
    expect(aside.classes()).toContain('w-72')
  })

  it('renders slot content', () => {
    const wrapper = mount(ScalarSidebar, {
      slots: {
        default: '<div class="test-content">Sidebar Content</div>',
      },
    })

    expect(wrapper.html()).toContain('Sidebar Content')
    expect(wrapper.find('.test-content').exists()).toBe(true)
  })

  it('renders multiple slot elements', () => {
    const wrapper = mount(ScalarSidebar, {
      slots: {
        default: `
          <nav>Navigation</nav>
          <div>Content</div>
          <footer>Footer</footer>
        `,
      },
    })

    expect(wrapper.find('nav').exists()).toBe(true)
    expect(wrapper.find('nav').text()).toBe('Navigation')
    expect(wrapper.text()).toContain('Content')
    expect(wrapper.find('footer').text()).toBe('Footer')
  })

  it('handles empty slot gracefully', () => {
    const wrapper = mount(ScalarSidebar)
    const aside = wrapper.find('aside')

    expect(aside.exists()).toBe(true)
    expect(aside.text()).toBe('')
  })
})
