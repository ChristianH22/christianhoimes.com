---
title: "Can AI Truly Innovate?"
date: 2026-08-12
description: "What separates human intelligence from the intelligence of an LLM, and can a machine create something genuinely new?"
image: /assets/images/essays/can-ai-truly-innovate/1.jpeg
---

<figure>
  <img src="{{ '/assets/images/essays/can-ai-truly-innovate/1.jpeg' | relative_url }}" alt="New algorithms enable efficient machine learning with symmetric data | MIT News | Massachusetts Institute of Technology" loading="lazy">
  <figcaption><a href="https://news.mit.edu/2025/new-algorithms-enable-efficient-machine-learning-with-symmetric-data-0730">MIT News</a></figcaption>
</figure>

Recently, I was talking with a few friends when a question came up: Can AI truly innovate? Is it able to make the same leaps in technology as humans have historically? I originally answered this question with human intelligence, and artificail intelligence are not the same and that the question is deeper than people make it out to be. As AI begins to influence the careers we pursue and the future of our economy and opportunity, I wanted to explore it more deeply.

We frequently say large language models are intelligent and “learn”. Imagine that I tell a model that I just opened a coffee shop called Atlas Coffee. It is on 82nd and Lexington, the shop closes at 8 p.m., and specializes making cappuccinos, my favorite. None of this information existed when the model was trained.

I can immediately ask, “What should I order with my croissant?” or “Can I go there at 7:30?” The model can answer both questions correctly. It will likely suggest to order a cappuccino, and say yes but the shop will close shortly after so make it quick. It has taken new information, connected the details, and applied them to my questions. Did the model actually learn that Atlas Coffee exists?

If you close the conversation and open a new one, the LLM without an external memory system, the model will probably have no idea what Atlas Coffee is given there are no other Atlas Coffee shops. Its underlying parameters remain exactly as they were before the conversation; The information enters the context, influences the model’s reasoning, and disappears when that context is removed.

The answers on either side of the AI debate miss what is actually happening on this point, because large language models have moved well beyond storing and repeating sentences. Their focus is to recognize patterns, adapt to context, connect distant ideas, and generate “original” outputs, yet their intelligence still operates differently from ours. A model has no personal history, unanswered question keeping it awake, ambition, fear of failure, or internal reason to care about the problem it is solving.

We first must define intelligence.

## 1. What Is Intelligence?

Not to be abrupt, but there is no universal definition of intelligence.

Psychologists have described intelligence through the ability to understand complex ideas, reason, overcome obstacles, learn from experience, and adapt to the environment [(Neisser et al., 1996)](https://psycnet.apa.org/record/1996-02655-001), and computer scientists Shane Legg and Marcus Hutter defined intelligence more broadly as an agent’s ability to achieve goals across a wide range of environments [(Legg & Hutter, 2007)](https://arxiv.org/abs/0712.3329?utm_source=chatgpt.com).

François Chollet, an AI researcher and the creator of the Keras machine-learning library, offers another useful perspective: A system’s intelligence should reflect how efficiently it can acquire a new skill, rather than simply how many tasks it can already perform [(Chollet, 2019)](https://arxiv.org/abs/1911.01547?utm_source=chatgpt.com).

Consider two students who receive the same score on an exam. One has memorized every question in advance, and the other has never seen the questions and works through them using the underlying concepts. The final scores tell us very little about the difference between their abilities because they both could have scored well. To understand their intelligence, we need to know how they arrived at the answers.

The same problem appears when we evaluate AI through benchmarks: A model may answer thousands of questions correctly after being trained on a significant portion of the information humans have recorded online. Its final score reflects the architecture of the model, the quality of its training, and the enormous amount of knowledge placed into it.

For this article, I will define intelligence as the ability to acquire, integrate, and apply knowledge in pursuit of a goal, especially when facing something unfamiliar.

This definition raises four questions.

Can the system acquire information it didn’t previously possess? Can it integrate the information it didn’t previously possess with what it already knows? Can it generalize that knowledge to an unfamiliar situation? Can it identify and pursue a meaningful goal with the same motivation as a human?

Current LLMs are remarkably capable in the first three areas, goal formation remains a different story. Humans encounter the world and decide that certain problems deserve their attention. That ability to assign importance may be the clearest boundary between human and machine intelligence today.

## 2. How Do LLMs Learn and Make Decisions?

Large language models learn during their training.

At a basic level, an LLM is trained to predict the next token in a sequence. A token can be a word, part of a word, punctuation, or another small unit of text. The model receives a sequence, predicts what should come next, and compares its prediction with the correct answer. An optimization algorithm then adjusts the model’s parameters based on the error.

This process occurs billions or trillions of times across books, websites, articles, computer code, and other data. Repeating the task across enormous datasets allows the model to develop mathematical representations of the relationships within language. Prediction gradually becomes something far more powerful than memorizing sentences.

The model learns that Paris is associated with France, gravity connects mass and acceleration, and a legal merger agreement follows a different structure from a poem. As the representations become more sophisticated, the model gains the ability to connect ideas, identify patterns, and apply information across different contexts.

The transformer architecture made this process far more powerful through a mechanism called attention [(Vaswani et al., 2017)](https://arxiv.org/abs/1706.03762). Attention helps the model determine which parts of the available context are most relevant when producing the next part of an answer.

Information acquired during training becomes distributed across the model’s parameters. This is often called parametric knowledge. There is no folder inside the model labeled history, medicine, or contract law. Knowledge exists across a massive network of numerical weights.

Training a frontier model requires enormous amounts of data, computation, money, and coordination. Once the model is deployed, individual conversations generally do not update those underlying parameters. Daily interactions occur separately from the training process that created the model’s capabilities.

### Learning inside a conversation

An LLM can also adapt without changing its parameters. This is known as in-context learning.

If I provide three examples of a new classification rule, the model may infer the pattern and correctly classify a fourth example. If I define a new term at the beginning of a conversation, the model can apply that definition throughout the rest of the exchange.

Research suggests that transformers can implement learning-like algorithms within their internal computations while their underlying weights remain unchanged [(von Oswald et al., 2023)](https://arxiv.org/abs/2212.07677?utm_source=chatgpt.com).

Calling this simple copying misses what the model is doing. The new information changes its behavior and allows it to solve problems that were absent from its training. The limitation is durability. Once the relevant context disappears, the adaptation usually disappears with it.

I think of the context window as a whiteboard. Information written on the board can guide everything that happens in the room. Once it is erased, a person may carry the lesson forward as part of their experience. A standard LLM returns to the same underlying parameters it had before the conversation began.

### Retrieval is not assimilation

Many AI systems address this limitation through retrieval-augmented generation, commonly called RAG. Before answering a question, the system searches an external collection of documents and places the most relevant information into the prompt. The model can then work with current company policies, medical literature, legal documents, or private organizational data without being retrained [(Lewis et al., 2020)](https://arxiv.org/abs/2005.11401?utm_source=chatgpt.com).

RAG gives the model something similar to access to a library. The database stores the material, retrieves the relevant pages, and places them in front of the model. The model then interprets what it has been given. This is extraordinarily useful, although the knowledge continues to live in the external system.

Fine-tuning and model editing create more durable changes by updating the parameters themselves. Even then, inserting a fact does not guarantee that the model has connected it to every related piece of knowledge.

The MQuAKE benchmark examined whether edited facts propagate through a model’s reasoning. If a model learns the identity of a new prime minister, it should also update answers to questions that depend on that person’s identity. Researchers found that model-editing methods could often recall an inserted fact while struggling with multi-step questions involving its consequences [(Zhong et al., 2023)](https://arxiv.org/abs/2305.14795?utm_source=chatgpt.com).

The update remained isolated. The model could repeat the new fact without following every implication.

### How does an LLM decide what to say?

When an LLM produces an answer, it calculates a probability distribution across possible next tokens. It selects a token, adds it to the sequence, and repeats the process.

More advanced reasoning systems may generate intermediate steps, compare approaches, use external tools, or spend additional computation before presenting an answer. The underlying process remains computational.

There is also no personal stake behind the answer. The model has no reputation to protect, consequence to experience, or internal concern about being wrong. Its response emerges from learned patterns, instructions, context, and mathematical optimization.

I think it is fair to say that an LLM learns. Training creates durable capabilities, while inference allows temporary adaptation. Human learning adds another layer. We continuously turn interactions into memories, intuitions, habits, and changes in how we understand the world.

## 3. Can an LLM Innovate or Create Something Fully New?

The claim that LLMs can only repeat their training data sounds intuitive. It begins to break down once we examine what creativity usually involves.

Human ideas rarely appear from nowhere. A musician draws from songs heard over a lifetime. An engineer works with physical principles and components developed by other people. A scientist forms a hypothesis from education, observation, and imagination.

Most creation begins with existing pieces. Creativity appears in how those pieces are combined, transformed, and extended into something that did not previously exist.

Researchers often define creativity through two central qualities: novelty and usefulness [(Runco & Jaeger, 2012)](https://psycnet.apa.org/record/2012-04002-011). A random sequence of letters may be new without carrying any value. A copied paragraph may be useful without being original. Creativity requires some combination of both qualities.

LLMs can produce novelty. Their probabilistic generation and broad internal representations allow them to produce sentences, code, and conceptual combinations that likely never appeared verbatim in their training data.

They can also perform well on tests designed to measure creative thinking. In one study, GPT-4 outperformed human participants on several divergent-thinking tasks involving originality and elaboration [(Hubert et al., 2024)](https://www.nature.com/articles/s41598-024-53303-w?utm_source=chatgpt.com). The study measures creative performance rather than an internal creative experience. That distinction matters, although the performance itself remains impressive.

The strongest evidence comes from results that can be objectively verified as new.

Google DeepMind’s FunSearch paired a pretrained LLM with an automated evaluator. The model generated computer programs, the evaluator tested them, and the highest-performing programs guided later generations. The system produced new constructions for the cap set problem and new algorithms for bin packing. Some of these results improved upon the best previously known solutions [(Romera-Paredes et al., 2024)](https://www.nature.com/articles/s41586-023-06924-6?utm_source=chatgpt.com).

This gives us a clear answer to part of the original question. LLM-based systems can contribute to genuine discoveries.

FunSearch also makes the remaining limitation easier to see. Human researchers selected the cap set problem, determined why it mattered, designed the system, defined success, and interpreted the result. The LLM searched the space of possible solutions inside the environment they created.

This is the difference between creative output and creative agency.

The more precise answer is that AI already participates in innovation. Its role currently resembles an extremely capable explorer. It can search enormous spaces of possibilities and surface ideas that people may never have considered. Humans continue to choose the destination and decide whether anything discovered along the way is meaningful.

## 4. What Do Humans Have That Current LLMs Do Not?

During a recent Huberman Lab discussion with Fei-Fei Li on [using AI to increase human intelligence and enrich humanity](https://www.youtube.com/watch?v=N5AQFYtqx8Q&utm_source=chatgpt.com), Li emphasized intuition, motivation, creativity, and unique human experience as important distinctions between people and current AI systems.

These qualities are difficult to separate because they develop together throughout a person’s life.

### Curiosity

Human curiosity begins with the feeling that something is missing.

A child opens a cabinet to see what is inside. A scientist notices that an experimental result does not fit the theory. An engineer takes apart a broken device because the failure is difficult to ignore.

An LLM can generate excellent questions when prompted. Researchers have also created reinforcement-learning systems with artificial curiosity signals that reward an agent for exploring unpredictable states or reducing uncertainty [(Pathak et al., 2017)](https://arxiv.org/abs/1705.05363).

These systems can explore effectively. The reason for exploring still originates with the designer. Left alone, a standard LLM does not grow restless over an unanswered question or return to it because it feels compelled to understand.

### Motivation

Humans pursue goals for biological, emotional, social, and personal reasons. Hunger motivates us to find food. Fear helps us avoid danger and the monsters under our bed or in our closet. Ambition can keep someone working on a problem for a decade. Love can lead a parent to make sacrifices that would make little sense through the lens of simple task optimization.

An LLM can describe these states and generate language that sounds highly motivated. It can also operate inside an agentic system with long-term objectives. The objective still comes from somewhere outside the model. Success and failure carry no personal consequences for it.

Persistence can be programmed. Human motivation has a different source. It grows from the fact that outcomes affect our lives, identities, relationships, and futures.

### Intuition

Intuition is often described as knowing something without being able to explain exactly how you know it. Much of what we call intuition may be compressed experience.

An experienced physician may sense that a patient is deteriorating before any individual measurement looks alarming. An investor may recognize a familiar pattern in a management team’s behavior. An engineer may hear a machine and immediately sense that something is wrong.

LLMs can produce intuitive-looking answers because they compress patterns from enormous datasets. Human intuition grows from a much more personal source. The physician has watched patients deteriorate. The engineer has heard machines fail. Their judgment carries traces of events they experienced and consequences they remember.

A model learns from descriptions of these events. A person carries the events forward as part of a life.

### Memory

AI systems do have memory. Their parameters encode information from training, context windows hold information temporarily, and external systems can preserve previous conversations.

Human autobiographical memory adds place, emotion, identity, and a sense of continuity across time. Episodic autobiographical memory allows us to remember personally experienced events, including what happened, where it occurred, and when it took place [(Lenormand et al., 2024)](https://www.nature.com/articles/s41598-024-76944-3?utm_source=chatgpt.com).

I understand the factual definition of a thunderstorm because I have experienced them; I can remember standing outside as a child, hearing the thunder, seeing the lightning, and feeling afraid. The memory became connected to an emotion, a place, and a specific moment in my life.

A database can preserve the date and location of a thunderstorm. My memory of that event contains something more personal. That storm became part of how I experienced the world.

### Experience and the speed of human learning

The most striking difference may be sample efficiency.

Traditional computer-vision systems were trained using enormous labeled datasets. ImageNet contains more than one million labeled images across one thousand object categories [(Deng et al., 2009)](https://ieeexplore.ieee.org/document/5206848?utm_source=chatgpt.com). A conventional model may need hundreds or thousands of examples to learn a category reliably.

Anyone who has trained a classification model has seen how data-hungry these systems can be. In my own work with machine learning, collecting and labeling enough representative data was often as important as designing the model itself. A human could understand the difference between the classes almost immediately. The model needed examples, training, validation, and careful adjustment.

Humans can sometimes learn from remarkably little explicit instruction. Two-year-old children have demonstrated the ability to form an initial association between a novel word and an object after a single brief exposure [(Spiegel & Halberda, 2011)](https://pubmed.ncbi.nlm.nih.gov/21145067/?utm_source=chatgpt.com). Adults can also recognize and reproduce unfamiliar visual concepts from a single example under controlled conditions [(Lake et al., 2015)](https://www.cs.cmu.edu/~rsalakhu/papers/LakeEtAl2015Science.pdf?utm_source=chatgpt.com).

The familiar comparison is that a child may recognize a cat after only a few encounters while a computer-vision model may require thousands of images. The comparison is directionally useful, although the child arrives with an enormous amount of prior experience.

Months of watching objects move, disappear, make sounds, and respond to touch have already created the foundation. The child can see the cat from different angles, hear it, touch its fur, watch it move, and observe how other people respond to it. Learning the word “cat” connects a new label to a world model that is already taking shape.

This is where our limited understanding of biology becomes a serious constraint. Artificial neural networks borrowed a loose idea from the brain, while transformer training through backpropagation follows its own engineering logic.

We still cannot fully explain how the brain forms concepts from sparse information, selects meaningful experiences, consolidates memories, or turns experience into intuition.

Lake and his colleagues argue that machines with more human-like learning may require causal models, intuitive understandings of physics and psychology, compositional representations, and the ability to learn how to learn [(Lake et al., 2017)](https://arxiv.org/abs/1604.00289).

Calls to simply give a model curiosity, intuition, or motivation skip over the fact that we do not fully understand how these qualities emerge within ourselves.

## 5. What Would the Future State Look Like?

Reaching human-like learning will require progress across several capabilities at once. Larger models and larger datasets may improve performance. Scale alone does not explain how a system could develop experience, persistent goals, or autonomous curiosity.

First, future systems would need persistent episodic memory.

A complete archive of every interaction solves the storage problem. Intelligence requires the system to determine which experiences matter, organize them over time, and retrieve them when they become relevant. Human memory is selective, associative, and continually reconstructed.

Second, AI would need continual learning.

A system should be able to update its knowledge through ongoing experience without requiring complete retraining or destroying capabilities it previously acquired. Neural networks can experience catastrophic forgetting when new training interferes with old knowledge. A system that truly learns throughout its existence would need to integrate new experiences while preserving a stable understanding of the world.

Third, the system would need stronger causal models.

Innovation depends on understanding how intervening on one part of a system changes another. Statistical associations can reveal patterns. Causal reasoning allows a scientist or engineer to imagine an altered world and predict what follows.

Fourth, future AI would need reliable metacognition.

The system should recognize what it knows, where its knowledge ends, and what evidence could change its conclusion. Current models can express uncertainty, although their confidence does not always correspond to their accuracy.

Finally, autonomous innovation would require some functional form of curiosity and motivation. The system would need to identify a gap in knowledge, decide that the gap deserves attention, and continue working without a person specifying every step.

These capabilities create an engineering opportunity and a serious safety problem. Persistent goals, self-directed exploration, and long-term planning would make AI a more independent innovator. They would also make its behavior harder to predict and control. Progress toward autonomy therefore makes alignment increasingly important.

My view is that the most productive future places human and artificial intelligence beside one another.

Humans live with the consequences of the problems we choose. That experience gives us curiosity, motivation, intuition, ethical judgment, and a sense of what matters. LLMs give those qualities greater reach by processing enormous amounts of information, connecting technical fields, testing arguments, and exploring possibilities without fatigue.

Consider the future of scientific research, where a scientist notices an unusual result and recognizes that it may matter. An AI system searches the literature, compares thousands of related experiments, generates possible mechanisms, and identifies contradictions. The scientist uses experience and judgment to select the most plausible hypothesis. The model helps design the next analysis, and the human interprets what the result means.

The same process can apply to engineering, law, medicine, finance, or nearly any other field. The human brings the question and an understanding of its consequences. The model expands the space of possible answers.

The value comes from combining these strengths. AI can give human curiosity a reach it has never had before.

## 6. Conclusion

Large language models can assimilate new information in several specific senses. Training creates durable representations. Context allows temporary adaptation. Retrieval supplies current information, and model editing can produce longer-lasting changes. These systems can generate novel combinations and contribute to genuine discoveries.

Human learning follows a different process. Every meaningful interaction has the potential to become part of our memory, judgment, and identity. Curiosity pulls us toward unanswered questions. Motivation keeps us working when progress is slow. Experience gradually becomes intuition. None of this diminishes how extraordinary the technology is.

AI is going to change how all of us operate. It can process vast amounts of information, identify relationships that people may miss, and develop logical arguments with remarkable speed. Refusing to use it would mean ignoring one of the most powerful intellectual tools humans have ever built.

AI should be involved in how we think, how we research. It should challenge assumptions, find relationships we missed, and show us possibilities we wouldn’t reach alone. I also want a person to remain responsible for the judgment behind the final decision. Processing more information does not automatically tell us what deserves to be pursued - we must chose this for ourselves.

AI can learn, reason, create, and contribute to discovery. Humans currently supply the curiosity, experience, motivation, and intuitive direction that turn those capabilities toward a meaningful purpose.

AI can help us find an answer. We still have to decide why the question matters.
