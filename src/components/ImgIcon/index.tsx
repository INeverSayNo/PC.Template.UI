import { computed, defineComponent, toRefs, unref } from 'vue'
import type { PropType } from 'vue'
import './style.less'

type Align = 'vertical' | 'horizontal'

export default defineComponent({
  name: 'ImgIcon',
  props: {
    width: {
      type: [Number, String] as PropType<number | string>,
      default: 1.4
    },
    height: {
      type: [Number, String] as PropType<number | string>,
      default: 1.4
    },
    imgName: {
      type: String as PropType<string>,
      default: ''
    },
    align: {
      type: String as PropType<Align>,
      default: 'vertical'
    },
    text: {
      type: String as PropType<string>,
      default: ''
    }
  },
  setup(props) {
    const { width, height, imgName, align } = toRefs(props)
    const fullSrc = computed(() => {
      return new URL(`../../assets/icons/${unref(imgName) || 'placeholder'}.png`, import.meta.url)
        .href
    })
    const widthRef = computed(
      () => `${/^[^A-Za-z]*$/.test(unref(width) + '') ? unref(width) + 'px' : unref(width)}`
    )
    const heightRef = computed(
      () => `${/^[^A-Za-z]*$/.test(unref(height) + '') ? unref(height) + 'px' : unref(height)}`
    )

    const renderCustomerIcon = () => (
      <>
        <img
          src={unref(fullSrc)}
          alt=""
          style={{ width: unref(widthRef), height: unref(heightRef) }}
        />
      </>
    )

    return () => (
      <p
        class="img-icon"
        style={{
          'flex-direction': unref(align) === 'vertical' ? 'column' : 'row'
        }}
      >
        {renderCustomerIcon()}
        {props.text ? (
          <span
            class={unref(align) === 'vertical' ? 'mt-02' : 'ml-02'}
            style={{ 'font-size': '14px' }}
          >
            {props.text}
          </span>
        ) : (
          ''
        )}
      </p>
    )
  }
})
