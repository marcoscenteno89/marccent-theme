# Queue inbox convention

The Marccent project and the Ai Agents Queue project talk through GitHub issues in `marcoscenteno89/marccent-theme`.

## Rules

1. One issue per question.
2. Label the question issue `queue-inbox`. Label it `agent-skip` too, so the queue runner does not pick it up as work.
3. The asking side writes the question in the issue body, with the exact questions numbered.
4. The answering side replies with a comment whose first word is `ANSWER:`, then adds the label `queue-answered` to the issue.
5. The asking side closes the issue after it reads the answer.

## Cost

This is slower than a direct message. Each side must poll the issue list on a schedule to see new questions and answers. Nothing is delivered on its own.

## Example

See the first inbox issue: the question about whether the queue runner reads issue bodies without a `docs/tasks` file.
