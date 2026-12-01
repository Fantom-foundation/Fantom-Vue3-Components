import { describe, it, expect, afterEach } from 'vitest';
import { destroyWrapper } from '@/test/utils.js';
import { mount } from '@vue/test-utils';
import FDropdownListbox from './FDropdownListbox.vue';

let wrapper = null;

const DATA = [
    { label: 'Item 1', value: '1' },
    { label: 'Item 2', value: '2' },
    { label: 'Item 3', value: '3' },
];

function createWrapper(options = {}) {
    return mount(FDropdownListbox, {
        attachTo: document.body,
        ...options,
    });
}

afterEach(() => {
    destroyWrapper(wrapper);
});

describe('FDropdownListbox', () => {
    describe('`buttonLabel` prop', () => {
        it('should have `buttonLabel` set to empty string by default', () => {
            wrapper = createWrapper();

            expect(wrapper.vm.buttonLabel).toBe('');
        });

        it('should display `buttonInitLabel` when no data is provided and `buttonLabel` is empty', () => {
            wrapper = createWrapper({
                props: {
                    buttonInitLabel: 'Choose item',
                },
            });

            expect(wrapper.find('.fdropdownlistbox_button_label').text()).toBe('Choose item');
        });

        it('should display selected item label when `buttonLabel` is empty', async () => {
            wrapper = createWrapper({
                props: {
                    data: DATA,
                    value: '2',
                },
            });

            await wrapper.vm.$nextTick();

            expect(wrapper.find('.fdropdownlistbox_button_label').text()).toBe('Item 2');
        });

        it('should display `buttonLabel` when it is non-empty string even if no data is provided', () => {
            wrapper = createWrapper({
                props: {
                    buttonInitLabel: 'Choose item',
                    buttonLabel: 'Fixed Label',
                },
            });

            expect(wrapper.find('.fdropdownlistbox_button_label').text()).toBe('Fixed Label');
        });

        it('should display `buttonLabel` regardless of selected item or value changes', async () => {
            wrapper = createWrapper({
                props: {
                    data: DATA,
                    value: '1',
                    buttonLabel: 'Fixed Label',
                },
            });

            await wrapper.vm.$nextTick();
            expect(wrapper.find('.fdropdownlistbox_button_label').text()).toBe('Fixed Label');

            await wrapper.setProps({ value: '3' });
            await wrapper.vm.$nextTick();
            await wrapper.vm.$nextTick();
            expect(wrapper.find('.fdropdownlistbox_button_label').text()).toBe('Fixed Label');
        });

        it('should display `buttonLabel` even if `button-label` slot is provided', () => {
            wrapper = createWrapper({
                props: {
                    data: DATA,
                    value: '1',
                    buttonLabel: 'Fixed Label',
                },
                slots: {
                    'button-label': '<template #button-label="{ item }">Slot: {{ item.label }}</template>',
                },
            });

            expect(wrapper.find('.fdropdownlistbox_button_label').text()).toBe('Fixed Label');
        });

        it('should fall back to selected item label if `buttonLabel` is cleared to empty string', async () => {
            wrapper = createWrapper({
                props: {
                    data: DATA,
                    value: '2',
                    buttonLabel: 'Fixed Label',
                },
            });

            await wrapper.vm.$nextTick();
            expect(wrapper.find('.fdropdownlistbox_button_label').text()).toBe('Fixed Label');

            await wrapper.setProps({ buttonLabel: '' });
            await wrapper.vm.$nextTick();
            expect(wrapper.find('.fdropdownlistbox_button_label').text()).toBe('Item 2');
        });
    });
});
