#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>

typedef struct {
    char question[150];
    char option[4][80];
    int answer;
} Question;

Question quiz[] = {
    {
        "Which function is the starting point of C?",
        {"main()", "start()", "run()", "printf()"},
        0
    },
    {
        "Which header file is used for printf()?",
        {"math.h", "stdio.h", "string.h", "time.h"},
        1
    },
    {
        "Which symbol ends a C statement?",
        {":", ";", "!", "."},
        1
    },
    {
        "Which data type stores integers?",
        {"float", "char", "int", "double"},
        2
    },
    {
        "Which operator gives the remainder?",
        {"/", "%", "*", "&"},
        1
    }
};

int main() {
    int i;

    printf("Content-Type: application/json\r\n\r\n");

    printf("{\"subject\":\"C Programming\",\"questions\":[");

    for(i = 0; i < 5; i++) {

        if(i > 0)
            printf(",");

        printf("{\"question\":\"%s\",\"options\":[",
               quiz[i].question);

        printf("\"%s\",\"%s\",\"%s\",\"%s\"],",
               quiz[i].option[0],
               quiz[i].option[1],
               quiz[i].option[2],
               quiz[i].option[3]);

        printf("\"answer\":%d}", quiz[i].answer);
    }

    printf("]}");

    return 0;
}