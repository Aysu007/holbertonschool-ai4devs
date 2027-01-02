#include <stdio.h>

void print_reversed(const int arr[], int size) {
    printf("Reversed array: ");
    for (int i = size - 1; i >= 0; i--) {
        printf("%d ", arr[i]);
    }
    printf("\n");
}

int main(void) {
    int values[] = {10, 20, 30, 40, 50};
    int length = sizeof(values) / sizeof(values[0]);

    print_reversed(values, length);
    return 0;
}
