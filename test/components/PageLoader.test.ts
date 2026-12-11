import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import PageLoader from '~/components/global/PageLoader.vue'

describe('PageLoader', () => {
  it('no renderiza nada cuando visible es false', () => {
    const wrapper = mount(PageLoader, { props: { visible: false } })
    expect(wrapper.find('.loader-overlay').exists()).toBe(false)
  })

  it('muestra el spinner y el texto mientras carga', () => {
    const wrapper = mount(PageLoader, { props: { visible: true, text: 'Cargando tu cuenta...' } })
    expect(wrapper.find('.loader-spinner').exists()).toBe(true)
    expect(wrapper.find('.loader-text').text()).toBe('Cargando tu cuenta...')
  })

  it('usa un texto por defecto', () => {
    const wrapper = mount(PageLoader, { props: { visible: true } })
    expect(wrapper.find('.loader-text').text()).toBe('Cargando...')
  })

  it('muestra el error y oculta el spinner cuando hay error', () => {
    const wrapper = mount(PageLoader, { props: { visible: true, error: 'Falló la carga' } })
    expect(wrapper.find('.loader-spinner').exists()).toBe(false)
    expect(wrapper.find('.loader-error').text()).toBe('Falló la carga')
  })

  it('emite retry al hacer click en Reintentar', async () => {
    const wrapper = mount(PageLoader, { props: { visible: true, error: 'Falló la carga' } })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('retry')).toHaveLength(1)
  })
})
