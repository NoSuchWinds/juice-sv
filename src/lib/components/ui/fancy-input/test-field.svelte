<script lang="ts">
    import { getContext } from 'svelte';
    // import { $state, $effect } from 'svelte';

    type InputContext = {
        registerNumberValue: (
            id: string,
            value: number,
            setValue: (val: number) => void,
            highlight: (active: boolean) => void,
            order: number
        ) => void;
        updateNumberValue: (id: string, value: number) => void;
        activeValueId: string | null;
    };

    const { registerNumberValue, activeValueId } = getContext<InputContext>('my-input-context');

    let { value, order = 0 }: { value: number; order?: number } = $props();

    // Internal state for highlighting
    let isHighlighted = $state(false);

    // Generate a unique ID for this instance (important if you have multiple NumberValue in a Root)
    // In a real app, you might pass a unique `name` prop or use a more robust ID generation.
    const id = Math.random().toString(36).substring(2, 9);

    // Function to update internal value and notify parent
    function setInternalValue(val: number) {
        value = val;
        // The Root component is driving the value, so we don't necessarily need to updateNumberValue from here
        // If the NumberValue could be edited independently (e.g., via a separate click), you'd call updateNumberValue here.
    }

    // Function to set highlight state from parent
    function setHighlight(active: boolean) {
        isHighlighted = active;
    }

    // Register with the Root component on mount
    $effect(() => {
        registerNumberValue(id, value, setInternalValue, setHighlight, order);
        // You might need an unregister mechanism on component destroy if dynamic additions/removals are expected
    });

    // Update internal state when `value` prop changes from outside (e.g., initial value)
    $effect(() => {
        setInternalValue(value);
    });

    // Class for visual highlighting
    let highlightClass = $derived(() => (isHighlighted ? 'highlighted' : ''));
</script>

<span class="number-value {highlightClass}" aria-hidden="true">
    {value}
</span>

<style>
    .number-value {
        font-family: monospace;
        padding: 2px 4px;
        border-bottom: 1px dashed transparent; /* Placeholder for highlighting */
        transition: border-bottom-color 0.2s ease-in-out;
        min-width: 1.5em; /* Ensure some space for empty values */
        text-align: center;
    }

    .number-value.highlighted {
        border-bottom-color: var(--highlight-color, blue);
    }
</style>