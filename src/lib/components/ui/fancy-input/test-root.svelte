<script lang="ts">
    import { setContext, getContext } from 'svelte';
    // import { $state, $derived, $effect } from 'svelte';
    import { type Snippet } from 'svelte'; // Import Snippet type for type safety

    // Define a type for the context
    type InputContext = {
        registerNumberValue: (
            id: string,
            value: number,
            setValue: (val: number) => void,
            highlight: (active: boolean) => void,
            order: number // To determine the order of values
        ) => void;
        updateNumberValue: (id: string, value: number) => void;
        activeValueId: string | null;
    };

    let { children }: { children: Snippet } = $props();

    // Internal state for Root
    let numberValueComponents = $state(
        new Map<
            string,
            {
                value: number;
                setValue: (val: number) => void;
                highlight: (active: boolean) => void;
                order: number;
            }
        >()
    );
    let activeValueIndex = $state(0);
    let rawInput = $state(''); // The raw input string from the user

    // Derive the ID of the currently active NumberValue component
    const activeValueId = $derived.by(() => {
        const sortedComponents = Array.from(numberValueComponents.entries()).sort(
            (a, b) => a[1].order - b[1].order
        );
        return sortedComponents[activeValueIndex]?.[0] || null;
    });

    // Provide the context
    setContext<InputContext>('my-input-context', {
        registerNumberValue: (id, value, setValue, highlight, order) => {
            // console.log(`Registering: ${id}, order: ${order}`);
            numberValueComponents.set(id, { value, setValue, highlight, order });
            // console.log('Current components:', Array.from(numberValueComponents.keys()));
        },
        updateNumberValue: (id, value) => {
            const comp = numberValueComponents.get(id);
            if (comp) {
                comp.value = value;
            }
            // Logic to update the overall combined value can go here
            // For now, we'll focus on communication
        },
        activeValueId: activeValueId // Provide the derived active ID to children
    });

    // Effect to highlight the active component
    $effect(() => {
        // console.log('Active value ID changed:', activeValueId);
        numberValueComponents.forEach((comp, id) => {
            comp.highlight(id === activeValueId);
        });
    });

    // Handle keyboard input on the root component
    function handleKeyDown(event: KeyboardEvent) {
        const sortedComponents = Array.from(numberValueComponents.entries()).sort(
            (a, b) => a[1].order - b[1].order
        );

        if (event.key === 'ArrowRight') {
            event.preventDefault();
            activeValueIndex = (activeValueIndex + 1) % sortedComponents.length;
            rawInput = ''; // Clear raw input when moving to next field
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            activeValueIndex = (activeValueIndex - 1 + sortedComponents.length) % sortedComponents.length;
            rawInput = ''; // Clear raw input when moving to previous field
        } else if (event.key >= '0' && event.key <= '9') {
            event.preventDefault();
            rawInput += event.key;
            // Logic to distribute the rawInput to the active NumberValue
            if (activeValueId) {
                const activeComp = numberValueComponents.get(activeValueId);
                if (activeComp) {
                    // This is simplified. You'd need more sophisticated parsing
                    // based on the type of input (date, time, etc.)
                    // For now, let's just update the active component's value
                    // as numbers are typed.
                    activeComp.setValue(parseInt(rawInput));
                }
            }
        } else if (event.key === 'Backspace') {
            event.preventDefault();
            rawInput = rawInput.slice(0, -1);
            if (activeValueId) {
                const activeComp = numberValueComponents.get(activeValueId);
                if (activeComp) {
                    activeComp.setValue(rawInput ? parseInt(rawInput) : 0); // Or null, depending on your desired empty state
                }
            }
        }
        // Add more complex parsing logic here for separators like '/' or ':'
        // and for committing values and moving to the next field
    }

    // This div serves as the focusable element for the entire composite component
    // and captures keyboard events.
</script>

<div
    role="spinbutton"
    tabindex="0"
    onkeydown={handleKeyDown}
    aria-valuenow={4}
    aria-valuetext={"4"}
    class="my-input-root"
>
    {@render children()}
</div>

<style>
    .my-input-root {
        display: inline-flex;
        align-items: center;
        border: 1px solid var(--border-color, #ccc);
        border-radius: 4px;
        padding: 4px 8px;
        background-color: var(--background-color, #fff);
        gap: 0.5em; /* Space between sub-components */
    }

    .my-input-root:focus-within {
        outline: 2px solid var(--focus-ring-color, blue);
        outline-offset: 2px;
    }
</style>