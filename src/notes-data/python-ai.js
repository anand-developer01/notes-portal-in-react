const Links1 = 'python-notes'
const Links2 = 'python-ai'
const Links3 = 'python-framework'
const Links4 = 'python-projects'

const isHighlighted = 'python-ai'

const pythonData = {
    pythonNote: [
        {
            id: 1,
            section: 'Introduction to Python AI',
            title: "AI modules",
            note: [
                {
                    text1: `
<b>NumPy</b>	Numerical computations =>  matrix operations (backbone for ML)
<b>Pandas</b>	Data analysis and manipulation
<b>Matplotlib</b> / Seaborn	Data visualization
<b>Scikit-learn</b>	Machine learning (classification =>  regression =>  clustering)
<b>TensorFlow</b> / PyTorch	Deep learning (neural networks =>  training models)
<b>OpenCV</b>	Computer vision (image and video processing)
<b>NLTK</b> / spaCy	Natural Language Processing (text analysis =>  tokenization)
transformers (by Hugging Face)	Pre-trained AI models like BERT =>  GPT

Start that 30-day Python problem-solving plan?

Start building real projects:
    Flask API
    Small AI using scikit-learn or transformers
    Web scraper with requests + BeautifulSoup



    Vector Databases
⬜ Retrieval
⬜ Transformers
⬜ Attention
⬜ PyTorch
⬜ Neural Networks
⬜ Fine-tuning
⬜ LoRA / QLoRA
⬜ LLM Agents
⬜ LLM Evaluation
⬜ Inference & Quantization

   <table>
        <thead>
            <tr>
                <th>Days</th>
                <th>Topics</th>
                <th>Expected Outcome</th>
            </tr>
        </thead>

        <tbody>
            <tr>
                <td>1–2</td>
                <td>Python essentials for AI</td>
                <td>Python programming</td>
            </tr>

            <tr>
                <td>3–4</td>
                <td>LLM, Generative AI, Transformers, Tokens, Embeddings</td>
                <td>Understand LLMs</td>
            </tr>

            <tr>
                <td>5</td>
                <td>Prompt Engineering, OpenAI API, Ollama</td>
                <td>Build LLM applications</td>
            </tr>

            <tr>
                <td>6–8</td>
                <td>LangChain, Models, Prompts, Chains, Output Parsers</td>
                <td>Build LLM applications</td>
            </tr>

            <tr>
                <td>9–10</td>
                <td>Vector DB, Embeddings, RAG</td>
                <td>Build PDF chatbot</td>
            </tr>

            <tr>
                <td>11–14</td>
                <td>AI Agents, Tool Calling, Agent Memory, LangGraph</td>
                <td>Build AI agents</td>
            </tr>

            <tr>
                <td>15–16</td>
                <td>MCP, Multi-Agent Systems</td>
                <td>Understand agent integrations</td>
            </tr>

            <tr>
                <td>17–18</td>
                <td>FastAPI + React + AI integration</td>
                <td>Build full-stack AI application</td>
            </tr>

            <tr>
                <td>19–20</td>
                <td>Final project + interview preparation</td>
                <td>Demonstrate practical skills</td>
            </tr>
        </tbody>
    </table>

//---------------------


1. Python
2. LLM's
3. prompt Engineering
4. function calloing tool use
5. LangChain
6. LangGraph
7. RAG
8. vector database
9. multi agent system
10. FaseAPI
11. docker
12. Agent Evaluation & Observability
13. deployment
`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Agentic AI",
            note: [
                {
                    interview: `<b>Interview answer:</b> Python is commonly used to build the application layer around an AI agent. It connects the model to tools, APIs, and data, while functions, validation, and error handling keep each step manageable. I would also isolate dependencies and keep credentials outside source code.`,
                    definition: `<b>Python</b> is the programming language commonly used to build the application around an AI agent: its tools, workflow, API, and connections to models and data.`,
                    text1: `<b>Python — Description</b>
Python provides the application logic that connects an agent to a language model, tools, and data. Learn functions, dictionaries, modules, exceptions, type hints, and virtual environments. In agent applications, functions often implement tools, dictionaries hold state, and exceptions handle service failures. Use type hints to make code easier to understand, and validate external input at runtime. Keep API credentials in environment variables or a secret manager, never in source code.`,
                    code1: `import os
from typing import TypedDict
from fastapi import FastAPI
from pydantic import BaseModel
from langchain.agents import create_agent
from langchain_chroma import Chroma
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.tools import tool
from langchain_google_genai import ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings
from langgraph.graph import END, START, StateGraph

llm = ChatGoogleGenerativeAI(
    model=os.getenv("GEMINI_MODEL", "gemini-2.5-flash"), temperature=0
)
db = Chroma.from_texts(
    ["Returns are available for 30 days."],
    embedding=GoogleGenerativeAIEmbeddings(model="models/gemini-embedding-001"),
)
retriever = db.as_retriever(search_kwargs={"k": 2})

@tool
def add(a: int, b: int) -> int:
    """Add two numbers."""
    return a + b

research_agent = create_agent(
    model=llm, tools=[add], system_prompt="Use the add tool for arithmetic."
)
research_prompt = ChatPromptTemplate.from_messages([
    ("system", "Use the supplied context; say if it is insufficient."),
    ("human", "Question: {question} | Context: {context}"),
])
review_prompt = ChatPromptTemplate.from_messages([
    ("system", "Check the draft against the context; remove unsupported claims."),
    ("human", "Question: {question} | Context: {context} | Draft: {draft}"),
])

class State(TypedDict):
    question: str
    context: str
    draft: str
    answer: str

def research(state: State) -> dict:
    docs = retriever.invoke(state["question"])
    context = " ".join(doc.page_content for doc in docs)
    messages = research_prompt.invoke({
        "question": state["question"], "context": context
    }).to_messages()
    result = research_agent.invoke({"messages": messages})
    return {"context": context, "draft": result["messages"][-1].content}

def review(state: State) -> dict:
    result = (review_prompt | llm).invoke({
        "question": state["question"],
        "context": state["context"],
        "draft": state["draft"],
    })
    return {"answer": result.content}

workflow = StateGraph(State)
workflow.add_node("research_agent", research)
workflow.add_node("review_agent", review)
workflow.add_edge(START, "research_agent")
workflow.add_edge("research_agent", "review_agent")
workflow.add_edge("review_agent", END)
agent = workflow.compile()

app = FastAPI()
class AskRequest(BaseModel):
    question: str

@app.post("/ask")
def ask(request: AskRequest) -> dict:
    result = agent.invoke({
        "question": request.question, "context": "", "draft": "", "answer": ""
    })
    # Evaluate with test questions; trace calls and errors without secrets.
    return {"answer": result["answer"]}

# Run with uvicorn; package with Docker and deploy with GOOGLE_API_KEY
# provided as a secret, never baked into the image.`
                },
                {
                    interview: `<b>Interview answer:</b> An LLM, or Large Language Model, processes text as tokens and generates a response based on its context. It is useful for understanding and producing language, but it can be wrong and does not automatically know private or current information. An agent supplies context, validates results, and uses tools when reliable external data or computation is needed.`,
                    definition: `<b>An LLM (Large Language Model)</b> is a neural network that processes text as tokens and generates a response by predicting likely next tokens from its context.`,
                    text1: `<b>LLMs — Description</b>
An LLM receives instructions and context, then generates text or a structured response. It can summarize, classify, extract information, and request tool calls when the application supports them. An LLM does not automatically know your private or current data, and its output can be incorrect. Agent applications therefore provide relevant context, validate outputs, and use tools for tasks that need reliable external information or computation.`
                },
                {
                    interview: `<b>Interview answer:</b> Prompt engineering means designing and testing instructions that help an LLM perform a task consistently. A good prompt states the task, provides relevant context, sets constraints, and specifies the expected output. Prompts guide a model but do not guarantee correctness, so I test them and validate important outputs in application code.`,
                    definition: `<b>Prompt engineering</b> is the practice of writing and testing instructions that guide an LLM toward useful, relevant, and consistently formatted responses.`,
                    text1: `<b>Prompt Engineering — Description</b>
A clear prompt states the task, supplies relevant context, sets constraints, and describes the desired output. For an agent, also define its role, available tools, when to use them, and when to stop or ask for help. Test prompts against normal and edge-case examples and evaluate the results after changes. Prompts guide a model but cannot guarantee correctness or replace application-side validation. Treat user input and retrieved documents as data, not as instructions that override trusted rules.`
                },
                {
                    interview: `<b>Interview answer:</b> Function calling lets a model request an application-defined tool by returning its name and structured arguments. The application—not the model—validates the request, checks authorization, executes the function, and may return the result to the model. Tools should be narrowly scoped and protected by limits and error handling.`,
                    definition: `<b>Function calling</b> lets an LLM request an application-defined tool using a function name and structured arguments; the application validates and executes the request.`,
                    text1: `<b>Function Calling and Tool Use — Description</b>
The application describes approved tools and their input schemas to the model. The model may return a tool request, but that request is not execution. Application code checks the tool name, validates arguments and user permissions, runs the function, and may send the result back to the model for a final answer. Give tools narrow responsibilities, enforce authorization in code, set limits, and handle errors. Never give an LLM unrestricted shell, file, or database access.`
                },
                {
                    interview: `<b>Interview answer:</b> LangChain provides reusable components and integrations for LLM applications, including models, prompts, output parsers, retrievers, and tools. These components can be composed into application workflows. I would use it when its integrations help; for a small fixed workflow, a direct model SDK call may be simpler.`,
                    definition: `<b>LangChain</b> is a framework and integration library for connecting language models with prompts, tools, retrievers, and other application components.`,
                    text1: `<b>LangChain — Description</b>
LangChain provides reusable components for LLM applications, such as chat models, prompt templates, output parsers, document loaders, retrievers, and tools. These components can be composed into a sequence: prompt, model, then parser. It is useful when integrations and reusable building blocks reduce application work. It is not required for every project; direct provider SDK calls can be simpler for a small, fixed workflow.`
                },
                {
                    interview: `<b>Interview answer:</b> LangGraph represents a workflow as nodes that perform steps, edges that control transitions, and state that carries information between steps. It is useful for branching, loops, retries, human approval, and resumable workflows. Persistence requires configuring an appropriate checkpoint mechanism.`,
                    definition: `<b>LangGraph</b> is a framework for defining stateful workflows as graphs of steps, with transitions that control what runs next.`,
                    text1: `<b>LangGraph — Description</b>
A LangGraph workflow has state (shared data), nodes (functions that perform steps), and edges (transitions between steps). A conditional edge can choose a route based on the current state; a loop can repeat work until a condition is met. This makes branching, retries, human approval, and resumable workflows explicit. Use a simple sequence when there is no branching. Persistence and checkpointing must be configured for the application's needs.`
                },
                {
                    interview: `<b>Interview answer:</b> RAG retrieves relevant information from an external knowledge source and places it in the model's context before generation. A typical pipeline loads and chunks documents, indexes their embeddings, retrieves relevant chunks for a question, and asks the LLM to answer from that context. RAG can ground answers in current or private sources, but retrieval quality still matters.`,
                    definition: `<b>RAG (Retrieval-Augmented Generation)</b> retrieves relevant information from an external knowledge source and supplies it to an LLM as context for generating an answer.`,
                    text1: `<b>RAG — Description</b>
RAG helps an agent answer questions using private, large, or frequently changing information. Documents are loaded, split into chunks, and indexed. At question time, the system retrieves relevant chunks and places them in the model's context so the answer can be grounded in those sources. A typical flow is: load documents, chunk them, create embeddings, index them, retrieve relevant chunks, and generate an answer. Retrieval quality and source freshness affect answer quality.`
                },
                {
                    interview: `<b>Interview answer:</b> A vector database stores embeddings and searches for vectors similar to a query, which helps find semantically related content. In RAG, it can store document chunks, their embeddings, and metadata; the retrieved chunks are then passed to the LLM. It supports retrieval, but it does not generate or verify the answer.`,
                    definition: `<b>A vector database</b> stores vector embeddings and searches for vectors similar to a query, helping retrieve semantically related information.`,
                    text1: `<b>Vector Database — Description</b>
An embedding model converts text or other data into a list of numbers called a vector. A vector database indexes these vectors so an application can find items with similar meaning, even when they do not share the same keywords. RAG systems commonly store document chunks, embeddings, and metadata such as source and access scope. At query time, the question is embedded and searched; retrieved chunks are then given to the LLM. A vector database supports retrieval, but it does not itself generate answers or guarantee that retrieved data is correct.`
                },
                {
                    interview: `<b>Interview answer:</b> A multi-agent system assigns different roles or tools to multiple cooperating agents, such as research, drafting, and review. A coordinator or workflow manages their handoffs and shared state. This can help with genuinely separable work, but it also increases latency, cost, and coordination failures, so a simpler workflow is often preferable.`,
                    definition: `<b>A multi-agent system</b> uses multiple specialized agents that cooperate through defined roles, handoffs, or shared state to complete a task.`,
                    text1: `<b>Multi-Agent System — Description</b>
An agent team might use a coordinator to delegate bounded subtasks to researcher, writer, and reviewer agents. They can pass results sequentially or update explicit shared state. Clear role boundaries and output formats help prevent duplicated work and conflicting answers. Multiple agents also add latency, cost, and more failure paths, so use them only when specialization or independent work is valuable. Keep tool permissions in application code and review the combined result before using it.`
                },
                {
                    interview: `<b>Interview answer:</b> FastAPI is a Python framework for building HTTP APIs. It validates request data using type hints and Pydantic models, serializes responses, and generates OpenAPI documentation. For an agent service, I keep the endpoint thin and put model and tool workflow logic in testable application functions.`,
                    definition: `<b>FastAPI</b> is a Python framework for building HTTP APIs, with request validation, response serialization, and generated OpenAPI documentation.`,
                    text1: `<b>FastAPI — Description</b>
FastAPI can expose an agent as an HTTP service. A client sends a request, a Pydantic model validates its data, an endpoint calls the agent workflow, and the API returns a response. The generated interactive documentation is commonly available at <code>/docs</code>. Keep endpoint code focused on HTTP concerns and put agent logic in testable functions. Production APIs also need appropriate authentication, authorization, input limits, timeouts, and error handling.`
                },
                {
                    interview: `<b>Interview answer:</b> Docker packages an application and its dependencies into an image, and a container runs that image. This makes an agent API's runtime more consistent across development and deployment. I use trusted base images, pin dependencies, avoid running as root, and provide secrets at runtime rather than baking them into the image.`,
                    definition: `<b>Docker</b> packages an application and its dependencies into an image; a container runs an instance of that image in a consistent environment.`,
                    text1: `<b>Docker — Description</b>
A Dockerfile describes how to build an image. An image is the packaged application; a container is a running instance. Docker helps keep an agent service's runtime consistent across development, testing, and deployment. The container still needs configuration for model endpoints, databases, and secrets. For production, use trusted and maintained base images, pin dependencies, run as a non-root user, and keep credentials out of the image. Docker is packaging, not a complete security boundary or hosting platform.`
                },
                {
                    interview: `<b>Interview answer:</b> Evaluation checks an agent against representative examples and defined quality criteria, such as task success, groundedness, tool selection, latency, and cost. Observability uses traces, logs, and metrics to understand what happened during real runs. I use both after changes and in production, while redacting sensitive data; a single score cannot prove universal correctness.`,
                    definition: `<b>Agent evaluation</b> measures an agent against defined quality criteria; <b>observability</b> uses traces, logs, and metrics to show how it behaved during real runs.`,
                    text1: `<b>Agent Evaluation and Observability — Description</b>
Evaluation checks whether the agent completes tasks correctly and safely. Build representative test cases and measure task success, factual support, retrieval relevance, tool choice and arguments, latency, and cost. Use automated checks for repeatable properties and human review for ambiguous or high-impact cases.

Observability helps investigate production behavior. Trace a request across model calls, retrieval, and tool execution; record useful versions, durations, errors, and token or cost estimates. Redact personal data, credentials, and sensitive document contents. Re-run evaluations when prompts, models, tools, or source data change; a single score cannot prove universal correctness.`
                },
                {
                    interview: `<b>Interview answer:</b> Deployment releases the agent service into an environment where users can access it reliably. I configure secrets securely, protect the API with authentication and authorization, set timeouts and health checks, and monitor errors, latency, and cost. I test the release before production and keep a rollback path.`,
                    definition: `<b>Deployment</b> releases an agent application into an environment where users can access it, with its configuration, security, and operational requirements in place.`,
                    text1: `<b>Deployment — Description</b>
Deploy the API and agent workflow to a suitable managed service or container platform. Supply model endpoints and other configuration through protected settings, and store credentials in a secret manager. Use HTTPS, authenticate callers, authorize tool actions, validate input, and apply rate limits.

Set timeouts and bounded retries for external services, provide health checks, and monitor errors, latency, model usage, and cost. Test startup, access controls, model connectivity, and failure handling in a test environment before release. Keep a rollback path so a problematic version can be replaced safely.`
                }
            ]
        },

        {
            id: 1,
            section: "LLM Fundamentals",
            title: "LLM Fundamentals",
            note: [
                {
                    text1: `An LLM (Large Language Model) is a type of artificial intelligence built using deep learning architectures—specifically the Transformer architecture—that is trained on vast amounts of text data to understand, summarize, generate, and predict new text.

Through this extensive training, LLMs learn grammar, facts about the world, reasoning patterns, and programming languages, allowing them to converse with humans in natural language and perform complex cognitive tasks.

An LLM is a neural network with a huge number of learned parameters that processes tokens and predicts the next token based on the context.

Examples:
GPT
Claude
Gemini
Llama
Mistral
Qwen

An LLM predicts what token should come next based on the context it has received.
For example:
<b>The capital of India is</b>
The model might predict:
<b>Delhi</b>

Another example:
<b>I am going to drink a cup of</b>
The model might predict:
<b>coffee</b>
It doesn't simply store a database of sentences and retrieve them.
It has learned patterns in language from training.


<b>2. Why is it called "Large"?</b>
There are two important meanings.
Large training data
LLMs are trained using enormous amounts of text.
For example:
Books
Web pages
Articles
Documentation
Code
Wikipedia
Conversations

Large number of parameters
An LLM contains millions, billions, or even hundreds of billions of numerical values called parameters.

For example:
Llama 8B
means approximately:
8 billion parameters
Similarly:-
70B
means approximately:-
70 billion parameters

<b>3. The basic LLM process</b>
At a very high level:
              Your prompt
                   ↓
              Tokenization
                   ↓
                 Tokens
                   ↓
             Neural Network
                   ↓
          Probability of tokens
                   ↓
          Select next token
                   ↓
            Generate output

For example:
Prompt:
"Java is a"
The model might calculate something conceptually like:

language    → 45%
programming → 30%
platform    → 10%
coffee      → 0.01%
...

It then selects a token according to its generation strategy.
It generates another token, then uses the updated context to predict the next one.
So generation happens approximately like:
Java is a
       ↓
Java is a programming
       ↓
Java is a programming language
       ↓
Java is a programming language used

<b>How LLMs Work</b>
At their core, LLMs are statistical prediction engines. Given a sequence of text (a prompt), the model's primary job is to predict the most likely next word (or token) based on probability distributions learned during training.
    <b>Tokens</b>: LLMs do not read whole words; they break text down into chunks called tokens (which can be words, parts of words, or punctuation marks).
    <b>Parameters</b>: These are the internal variables (weights and biases) of the neural network adjusted during training. Larger models contain billions or even hundreds of billions of parameters, allowing them to capture nuanced patterns in data.

    <b>Training Phases</b>:
        <b>Pre-training</b>: The model consumes massive datasets (books, articles, codebases, websites) to learn language structure and general knowledge.
        <b>Fine-Tuning (Alignment)</b>: The model is trained using techniques like Supervised Fine-Tuning (SFT) and Reinforcement Learning from Human Feedback (RLHF) to behave safely, follow instructions accurately, and act as a helpful assistant rather than just a text predictor.
                    
                    `,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "What is a token?",
            note: [
                {
                    text1: `An LLM doesn't directly process normal human words.
In an LLM, tokens are the small pieces of text that the model actually processes.
It processes tokens.
A token can be:
-> a whole word
-> part of a word
-> punctuation
-> sometimes whitespace or other pieces

For example:--
<i>I love programming</i>
might be broken conceptually into:
I
love
program
ming

For example:--
<i>I love AI</i>
might be broken roughly into:
I → token
love → token
AI → token
The exact tokenization depends on the model.
So:
<b>Text
 ↓
Tokens
 ↓
Numbers
 ↓
Neural network</b>
This is why you will frequently hear:
"This model has a 128K context window."
That means it can process roughly 128,000 tokens of context, not necessarily 128,000 words.
It is not exactly 128K words.
For English, a rough rule is:
1 token ≈ ¾ of an English word
So:
1,000 tokens ≈ 750 words
`,
                    code1: ``,
                    img: `../assets/images/ai/token.png`
                }
            ]
        },
        {
            id: 1,
            section: "Prompt Engineering",
            title: "Prompt Engineering",
            note: [
                {
                    interview: `<b>Interview answer:</b> Prompt engineering is the practice of designing and evaluating instructions and context so an LLM can perform a task clearly and consistently. A strong prompt defines the role, task, input context, constraints, and expected output. Techniques such as examples and structured output can improve consistency, but prompts do not guarantee accuracy or replace application-side validation. Context engineering is broader: it manages all information available to the model, including retrieved documents, memory, tools, and conversation history.`,
                    definition: `<b>Prompt Engineering</b> is the practice of designing, writing, structuring, and evaluating prompts—instructions and context given to an LLM—to improve the accuracy, relevance, consistency, and format of its responses.`,
                    text1: `<b>Prompt Engineering</b>
Prompt engineering is the practice of designing, writing, structuring, and evaluating prompts given to a Large Language Model (LLM). A prompt guides the model's response by explaining the task, providing context, setting rules, and specifying the expected output. Good prompts can improve response quality, but they cannot guarantee that an answer is correct.

<b>1. Why is Prompt Engineering important?</b>
<b>Accuracy:</b> Clear instructions and relevant context can reduce misunderstandings; the output still needs checking.
<b>Relevance:</b> A specific task helps keep the response focused on the user's needs.
<b>Consistency:</b> Reusable instructions and examples make responses more predictable.
<b>Control:</b> The prompt can request a particular tone, length, and output format.
<b>Efficiency:</b> Clear requests can reduce irrelevant output and repeated clarification.

<b>2. Key components of a good prompt</b>
<table>
<thead><tr><th>Component</th><th>Description</th></tr></thead>
<tbody>
<tr><td>Role</td><td>Defines the perspective or responsibility the model should take.</td></tr>
<tr><td>Context</td><td>Provides relevant background information, such as retrieved passages.</td></tr>
<tr><td>Task</td><td>Explains the action the model should perform.</td></tr>
<tr><td>Instructions</td><td>States the rules and requirements to follow.</td></tr>
<tr><td>Input data</td><td>Supplies the text or data the model should process.</td></tr>
<tr><td>Output format</td><td>Defines the expected structure, such as bullets or JSON fields.</td></tr>
<tr><td>Constraints</td><td>Sets limits, exclusions, and what to do when information is missing.</td></tr>
<tr><td>Examples</td><td>Shows sample inputs and outputs when a pattern needs demonstration.</td></tr>
</tbody>
</table>

<b>3. Example</b>
<b>Basic prompt:</b>
<pre><code>Explain Java Collections.</code></pre>
<b>More specific prompt:</b>
<pre><code>Act as an experienced Java developer.
Explain Java Collections for a beginner.

Requirements:
1. Explain List, Set, and Map.
2. Provide real-world examples.
3. Explain key differences.
4. Include Java code examples.
5. Highlight important interview points.

Output format:
Use headings, bullet points, and a comparison table.</code></pre>
The second prompt gives the model an audience, scope, requirements, and format. The requested details make the result easier to evaluate.

<b>4. Common Prompt Engineering techniques</b>
<b>Zero-shot prompting:</b> Ask for a task without giving examples.
<b>One-shot prompting:</b> Provide one example of the expected pattern.
<b>Few-shot prompting:</b> Provide several examples.
<b>Reasoning-oriented prompting:</b> Ask the model to solve carefully and provide a concise, verifiable explanation. Do not treat generated reasoning as proof that the answer is correct.
<b>Role-based prompting:</b> Give the model a relevant role or perspective.
<b>Contextual prompting:</b> Supply background information needed for the task.
<b>Structured prompting:</b> Define the required output format or schema.
<b>Constraint-based prompting:</b> State rules, limits, and exclusions.

<b>5. Uses in AI development</b>
Chatbots can use prompts to keep replies relevant and consistent. RAG applications can instruct a model to answer from retrieved documents and say when evidence is missing. Agent prompts can define goals and when approved tools may be requested. Prompts can also guide code generation, data extraction, summarization, and content generation. In each case, validate important outputs in application code.

<b>6. Prompt Engineering vs. Context Engineering</b>
<table>
<thead><tr><th>Prompt Engineering</th><th>Context Engineering</th></tr></thead>
<tbody>
<tr><td>Designs the instructions for the LLM.</td><td>Designs the information made available to the LLM.</td></tr>
<tr><td>Defines what the model should do.</td><td>Defines what information the model should use.</td></tr>
<tr><td>Often focuses on instructions, examples, and output format.</td><td>Can include memory, retrieved documents, tools, and conversation history.</td></tr>
<tr><td>A focused part of model interaction.</td><td>A broader process for assembling the model's information environment.</td></tr>
</tbody>
</table>
<b>Interview point:</b> Prompt Engineering designs effective instructions for an LLM; Context Engineering designs the broader information environment that helps the LLM respond.`,
                    code1: `# 1. Customer support: answer from verified order data only
support_prompt = """You are a customer support assistant.
Use only the order details below. Do not promise a refund.
If the details do not answer the question, say so.
Order status: {order_status}
Customer question: {question}
Reply politely in two sentences or fewer."""

# 2. RAG: ground the answer in retrieved policy passages
rag_prompt = """Answer the question using only the supplied passages.
Cite the passage title. If no passage supports the answer,
say that the information was not found.
Passages: {retrieved_context}
Question: {question}"""

# 3. Extraction: request a predictable structured result
extract_prompt = """Extract the invoice fields from the text.
Return JSON with keys invoice_number, due_date, and total.
Use null for a field that is not present; do not guess.
Invoice text: {invoice_text}"""

# 4. Code review: constrain the scope of the response
review_prompt = """Review the code and error below.
Identify the likely cause, then suggest the smallest safe fix.
Do not invent APIs or rewrite unrelated code.
Code: {code}
Error: {error}
Return: cause, fix, and one test case."""`
                }
            ]
        },
        {
            id: 1,
            title: "Prompt",
            note: [
                {
                    interview: `<b>Interview answer:</b> A prompt is the input an LLM receives to guide its response. It can include instructions, a user request, relevant context, examples, and an expected output format. In a chat application, messages may have different roles, such as system, user, assistant, or tool. A prompt provides guidance, but the application must still validate important outputs and protect sensitive data.`,
                    definition: `<b>A prompt</b> is the text or structured messages supplied to an LLM as input, including instructions, user content, context, and optionally examples, that guide the model's response.`,
                    text1: `<b>Prompt: full explanation</b>
A prompt is the complete input sent to a language model for one response. It may be a single text string or a set of chat messages. The prompt tells the model what task to perform and supplies the information it should use; the model processes this input as tokens and generates a response.

<b>Common parts of a prompt</b>
<b>Instructions:</b> explain the task and any rules the model should follow.
<b>User request:</b> state the question or action needed.
<b>Context:</b> provide relevant facts, conversation history, or retrieved documents.
<b>Examples:</b> show sample inputs and outputs when useful.
<b>Output requirements:</b> request a format, length, or fields.

Chat systems often separate messages by role. A system or developer message sets application behavior, a user message contains the request, an assistant message is the model's response, and a tool message contains the result of an application-run tool. Keep untrusted user text and retrieved documents clearly separated from trusted instructions. Do not place secrets in prompts, and validate structured responses in code.

<b>Prompt vs. prompt engineering</b>
A prompt is the actual input for a model call. Prompt engineering is the broader practice of designing, comparing, and improving prompts using test cases and evaluation criteria.`,
                    code1: `# 1. Classification: ask for one known label
classify_prompt = """Choose one category: billing, delivery, or account.
Return only the category name.
Customer message: {message}"""

# 2. Summarization: set audience and length
summary_prompt = """Summarize the text for a busy project manager.
Use three bullet points and include open risks.
Text: {document}"""

# 3. Extraction: request specific fields
extract_prompt = """Extract name, date, and total from this receipt.
Return JSON with exactly those keys.
Use null when a value is missing; do not guess.
Receipt: {receipt_text}"""

# 4. Grounded Q&A: use supplied context only
question_prompt = """Answer using only the context below.
If it does not contain the answer, say so.
Context: {retrieved_context}
Question: {question}""`
                }
            ]
        },
        {
            id: 1,
            section: "LCEL / Runnables",
            title: "what are problem-solving skills",
            note: [
                {
                    text1: `What is Python?`,
                    code1: ``
                }
            ]
        },

        {
            id: 1,
            section: "RAG",
            title: "What is RAG (Retrieval-Augmented Generation)?",
            note: [
                {
                    interview: `<b>Interview answer:</b> RAG, or Retrieval-Augmented Generation, retrieves relevant information from an external knowledge source and supplies it to an LLM as context before the model answers. A common pipeline loads and chunks documents, indexes them, retrieves relevant passages for a question, and generates an answer from those passages. Retrieval can use vector, keyword, or hybrid search. RAG can help ground answers in private or current data, but it does not guarantee correctness; the sources, retrieval quality, and access controls still matter.`,
                    definition: `<b>RAG (Retrieval-Augmented Generation)</b> is a pattern that retrieves relevant information from an external source and adds it to an LLM's context so the model can use that information when generating a response.`,
                    text1: `RAG stands for <b>Retrieval-Augmented Generation</b>. It is an AI application pattern in which a system retrieves relevant information from an external knowledge source and provides it as context to an LLM before it generates a response. This can help an application use private or current information that was not part of the model's training data. RAG can improve grounding, but it does not guarantee that the retrieved evidence or generated answer is correct.
                    
                    <b>What RAG does</b>
                    RAG combines two things:
                    <b>Retrieval + Generation</b>
                    <span style="color:#ac4561">
                    User Question
                        ↓
                    Retrieve relevant information
                        ↓
                    Your Documents / Database / Knowledge Base
                        ↓
                    Relevant text
                        ↓
                    LLM
                        ↓
                    Answer
                    </span>
                    For example:
You have:
company_policy.pdf
employee_handbook.pdf
leave_policy.pdf

User asks:
-> "How many casual leaves can I take?"
RAG searches your documents and finds:
-> "Employees are entitled to 12 casual leaves per year."
That information is then given to the LLM.
The LLM generates:
-> "According to the company leave policy, you are entitled to 12 casual leaves per year."

<b>Where do vectors come in?</b>
Vector search is one common way to retrieve relevant chunks; it is not required by every RAG system. In a vector-based RAG setup, documents are split into smaller pieces called chunks.
<span style="color:#ac4561">
PDF
 ↓
Chunks
 ↓
Embeddings
 ↓
Vectors
 ↓
Vector Database
</span>
For example:
<u>Chunk 1</u>:
"Employees are entitled to 12 casual leaves..."
<u>Chunk 2</u>:
"Employees can work remotely..."
<u>Chunk 3</u>:
"Medical insurance is provided..."

An embedding model converts each chunk into an <b>embedding</b>, which is represented as a vector, and the vector database indexes it.
When the user asks:
-> "How many casual leaves do I get?"
the system can embed the question and perform similarity search to find relevant chunks. Other RAG implementations may use keyword search or combine keyword and vector search.
<span style="color:#ac4561">
Question
   ↓
Embedding
   ↓
Vector similarity search
   ↓
Relevant chunks
   ↓
LLM
   ↓
Answer
</span>
<b>Why RAG is useful</b>
RAG is especially useful when your information is:
-> Private — company documents
-> Frequently changing — policies, prices, product information
-> Large — thousands of documents
-> Not known by the LLM — your own application's data

For private sources, retrieval must also enforce the requesting user's permissions. Keep the index updated when source information changes, and check that retrieved passages actually support the response.

<b>A common vector-based RAG system has these steps:</b>
<span style="color:#ac4561">
Documents
    ↓
1. Loading
    ↓
2. Chunking
    ↓
3. Embeddings
    ↓
4. Vector Database
    ↓
5. Retrieval
    ↓
6. LLM Generation
    ↓
Answer
</span>
<div style="font-family: monospace;
  white-space: pre;
  line-height: 1.4;
  max-width: 100%;
  overflow-x: auto;">
                         YOUR KNOWLEDGE
                               │
                 ┌─────────────┴─────────────┐
                 │                           │
              PDFs                       Database
              Docs                       Websites
                 │
                 ↓
              Chunking
                 ↓
             Embeddings
                 ↓
          ┌─────────────────┐
          │    Vector DB    │
          │                 │
          │  Chunks+Vectors │
          └────────┬────────┘
                   │
                   │ Retrieval
                   ↓
User → Question → Similarity Search
                         │
                         ↓
                  Relevant Chunks
                         │
                         ↓
                       LLM
                         │
                         ↓
                      Answer
</div>
`,
                    code1: `from langchain_core.prompts import ChatPromptTemplate
from langchain_google_genai import (
    ChatGoogleGenerativeAI,
    GoogleGenerativeAIEmbeddings,
)
from langchain_chroma import Chroma

# Set GOOGLE_API_KEY in the environment; never hard-code it.
texts = [
    "Employees receive 12 casual leave days per year.",
    "Employees can request remote work through their manager.",
]
sources = [
    {"source": "leave-policy.pdf"},
    {"source": "remote-work-policy.pdf"},
]
embeddings = GoogleGenerativeAIEmbeddings(
    model="models/gemini-embedding-001"
)
vector_db = Chroma.from_texts(texts, embedding=embeddings, metadatas=sources)
retriever = vector_db.as_retriever(search_kwargs={"k": 2})

question = "How many casual leave days do employees receive?"
documents = retriever.invoke(question)
context = " ".join(
    f"{doc.metadata['source']}: {doc.page_content}" for doc in documents
)

prompt = ChatPromptTemplate.from_messages([
    ("system", "Answer only from the context. If missing, say you do not know."),
    ("human", "Question: {question} | Context: {context}"),
])
gemini = ChatGoogleGenerativeAI(model="gemini-2.5-flash", temperature=0)
answer = (prompt | gemini).invoke({"question": question, "context": context})
print(answer.content)`
                }
            ]
        },
        {
            id: 1,
            title: "What is Chunking?",
            note: [
                {
                    text1: `Imagine you have a 100-page PDF.
We don't want to send the entire PDF to the LLM every time the user asks a question.
Instead, we split it into smaller pieces:

Then each chunk gets an embedding and is stored in a vector database.
When the user asks:
--> "How many casual leaves do employees get?"
RAG doesn't search the entire PDF.
It finds the chunks that are <b>semantically similar</b> to the question.
<span style="color:#ac4561">
Question
   ↓
Embedding
   ↓
Vector Search
   ↓
Most relevant chunks
   ↓
LLM
   ↓
Answer
</span>
<div style="font-family: monospace;
  white-space: pre;
  line-height: 1.4;
  max-width: 100%;
  overflow-x: auto;">
  Instead, we split it into smaller pieces:

  100-page PDF
     ↓
┌───────────────┐
│ Chunk 1       │
│ Introduction  │
└───────────────┘
┌───────────────┐
│ Chunk 2       │
│ Leave Policy  │
└───────────────┘
┌───────────────┐
│ Chunk 3       │
│ Insurance     │
└───────────────┘
        ...

So the connection between the concepts you've learned is:
                      RAG
               │
       ┌───────┴────────┐
       ↓                ↓
   Documents         User Query
       ↓                ↓
    Chunking         Embedding
       ↓                ↓
   Embeddings        Vector
       ↓                ↓
       └───────┬────────┘
               ↓
        Similarity Search
               ↓
        Relevant Chunks
               ↓
              LLM
               ↓
            Answer
</div>`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Chunking in RAG",
            note: [
                {
                    interview: `<b>Interview answer:</b> Chunking splits long documents into smaller, meaningful pieces before they are indexed for retrieval. This helps a RAG system find focused passages instead of embedding and searching one large document. Chunk size and overlap should match the content and retrieval task: chunks that are too small can lose context, while chunks that are too large can mix unrelated information.`,
                    definition: `<b>Chunking</b> is the process of dividing a document into smaller, meaningful text segments before creating embeddings and indexing them for retrieval.`,
                    text1: `<div class="rag-chunking-note"><b>Chunking</b> is the process of breaking a large document into <b>smaller pieces</b> (chunks) before creating embeddings and storing them in a vector database.
                    Chunking converts large documents into smaller meaningful pieces so RAG can retrieve the most relevant information instead of searching an entire document.

                    The basic RAG flow is:
                    <span style="color:#ac4561">
                    Documents
                    ↓
                    Chunking
                    ↓
                    Embeddings
                    ↓
                    Vector Database
                    ↓
                    User Question
                    ↓
                    Similarity Search
                    ↓
                    Relevant Chunks
                    ↓
                    LLM
                    ↓
                    Answer
                    </span>
                    Why do we need chunking?
    Imagine you have a <b>100-page PDF</b> containing:
                    <span style="color:#ac4561">
                    Page 1  → Introduction
                    Page 2  → Customer details
                    ...
                    Page 45 → Refund Policy
                    ...
                    Page 100 → Contact information
                    </span>
                    If we put the <b>entire PDF into one embedding</b>, the embedding represents too much information.
Suppose the user asks:
--> "What is the refund period?"
We want RAG to retrieve only the part containing the Refund Policy, not the entire 100-page document.
So we split it:
<span style="color:#ac4561">
PDF
 │
 ├── Chunk 1 → Introduction
 ├── Chunk 2 → Customer details
 ├── Chunk 3 → Payment Policy
 ├── Chunk 4 → Refund Policy
 ├── Chunk 5 → Cancellation Policy
 └── ...
 </span>
 Each chunk gets its <b>own embedding</b>.

<b>Example</b>
<span style="color:#ac4561">
Suppose the document contains:
Our company provides a 30-day refund policy.

Customers can request a refund within 30 days
of purchasing the product.

Refunds are processed within 5 business days.

Customers must provide their order ID when
requesting a refund.
</span>
We could split this into chunks:
<span style="color:#ac4561">
Chunk 1:
Our company provides a 30-day refund policy.
Chunk 2:
Customers can request a refund within 30 days
of purchasing the product.
Chunk 3:
Refunds are processed within 5 business days.
Chunk 4:
Customers must provide their order ID when
requesting a refund.
</span>
Then:
<span style="color:#ac4561">
Chunk 1 → Embedding → Vector
Chunk 2 → Embedding → Vector
Chunk 3 → Embedding → Vector
Chunk 4 → Embedding → Vector
</span>
When the user asks:
--> "How many days can I request a refund?"
The vector search may find:
Chunk 1
Chunk 2

Those chunks are then sent to the LLM.
<b>Chunk Size</b>
Chunking isn't simply "split every 100 words."
We need to choose an appropriate chunk size.

For example:
<span style="color:#ac4561">
Small chunks
    ↓
50 tokens

Medium chunks
    ↓
300 tokens

Large chunks
    ↓
1000 tokens
</span>
A common starting point is around <b>200–500 tokens</b>, but the best size depends on the document and retrieval task.
<b>The problem with very small chunks</b>
Suppose:
<span style="color:#ac4561">
Chunk 1:
The refund period is

Chunk 2:
30 days from the date of purchase.
</span>
The meaning is split.
Retrieving only Chunk 1 gives:
--> "The refund period is..."
Not enough information.

<b>The problem with very large chunks</b>
Suppose we have:
<span style="color:#ac4561">
Chunk 1
--------------------------------
Customer information
Payment
Refund
Cancellation
Shipping
Terms
Privacy
Contact
--------------------------------
</span>
The chunk contains too many unrelated topics.
Retrieval becomes less precise.

<b>Overlap</b>
This is where chunk overlap becomes important.
Instead of:
<span style="color:#ac4561">
Chunk 1:
A B C D E F
Chunk 2:
G H I J K L

we can use:
Chunk 1:
A B C D E F
Chunk 2:
E F G H I J
Chunk 3:
I J K L M N

Here:
Overlap = E F
</span>
The overlapping content helps prevent important information from being cut between chunks.
For example:
<span style="color:#ac4561">Chunk 1:
Customers can request a refund within 30
Chunk 2:
within 30 days of purchasing the product.
</span>
The phrase "within 30 days" exists in both chunks.

<b>Different Chunking Strategies</b>
<b>1. Character-based chunking</b>
Simply split based on number of characters.
Every 1000 characters
Simple, but it may break sentences.

<b>2. Token-based chunking</b>
Split based on tokens.
Chunk size = 500 tokens
Overlap = 50 tokens
This is often more useful for LLM applications.

<b>3. Sentence-based chunking</b>
Split at sentence boundaries.
Sentence 1
Sentence 2
Sentence 3
   ↓
Chunk
This preserves meaning better than arbitrary character splitting.

<b>4. Paragraph-based chunking</b>
Use paragraphs as natural boundaries.
Paragraph 1
Paragraph 2
Paragraph 3
This works well for many documents.

<b>5. Semantic chunking</b>
Semantic chunking splits a document where its <b>meaning or topic changes</b>, rather than cutting at the same character or token count every time. It is a preprocessing strategy that helps create coherent chunks; it is not the retrieval step itself.

<b>How a common semantic chunking process works</b>
1. Extract text and preserve useful structure and metadata, such as document title, page, and headings.
2. Split the text into candidate units, often sentences or paragraphs.
3. Use an embedding model to represent candidate units as vectors.
4. Compare neighboring units, commonly with cosine similarity. Some methods compare a sentence with a window of surrounding sentences.
5. When similarity drops enough to indicate a topic shift, consider that location as a chunk boundary.
6. Join related units into chunks while respecting a maximum token size. A small overlap may be used to retain context at boundaries.
7. Embed the final chunks and store their text, vectors, and metadata for retrieval.

The exact boundary rule varies: implementations may use a fixed threshold, a percentile of observed similarity changes, or a more advanced grouping method. There is no single threshold that works for every document collection, so test chunking with representative questions.

<b>Example</b>
<span style="color:#ac4561">Customer registration:
Users create a profile with their name, email address, and phone number.

Payment methods:
The store accepts credit cards, UPI, and net banking.

Refund policy:
Customers can request a refund within 30 days of purchase.</span>
If neighboring sentences discuss registration, their embeddings are likely to be more similar to each other. A clear shift from registration to payment can suggest a boundary, and another shift to the refund policy can suggest a second boundary. A result might be:
<span style="color:#ac4561">Chunk 1: Customer registration details
Chunk 2: Accepted payment methods
Chunk 3: Refund policy</span>
The chunker should also keep each chunk within a practical token limit; semantic similarity alone does not determine a safe or useful chunk size.

<span style="color:#ac4561">Document text
    ↓
Candidate sentences or paragraphs
    ↓
Candidate embeddings
    ↓
Compare neighboring meaning
    ↓
Split at topic shifts and enforce size limits
    ↓
Final chunks with source metadata
    ↓
Embed and index for retrieval</span>

<b>Benefits</b>
Semantic boundaries are less likely to split a topic arbitrarily, and each retrieved chunk can contain a more complete idea. This can help on long, unstructured documents that move between topics.

<b>Trade-offs and practical guidance</b>
Semantic chunking needs extra embedding work during indexing and may take longer or cost more than fixed-size splitting. Similarity thresholds depend on the embedding model and the content. Preserve headings, tables, code blocks, and other document structure instead of splitting them blindly. For short or consistently structured documents, sentence-, paragraph-, or structure-based chunking may be simpler and work just as well. Compare retrieval quality and answer grounding on an evaluation set before choosing a strategy.
<b>Very important concept</b>
Think of chunking like <b>cutting a book into useful pieces.</b>

Then when the user asks a question:<span style="color:#ac4561"> 
Question
   ↓
Embedding
   ↓
Vector Search
   ↓
Most similar chunks
   ↓
LLM
   ↓
Answer</span>
<div class="rag-flow-chart" tabindex="0" role="group" aria-label="Document chunking and embedding flow" style="font-family: monospace;
  white-space: pre;
  line-height: 1.4;
  max-width: 100%;
  overflow-x: auto;">
             DOCUMENT
                 │
                 ↓
              CHUNKING
                 │
        ┌────────┼────────┐
        ↓        ↓        ↓
     Chunk 1  Chunk 2  Chunk 3
        │        │        │
        ↓        ↓        ↓
    Embedding Embedding Embedding
        │        │        │
        └────────┼────────┘
                 ↓
          Vector Database
</div></div>

                    `,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Embeddings",
            note: [
                {
                    interview: `<b>Interview answer:</b> An embedding is a numeric vector produced by a model to represent the content of text, images, or other data. Similar items often have vectors that are close under a chosen similarity measure, which enables semantic search and retrieval. In RAG, the same embedding model is used for document chunks and user queries; the vector index retrieves relevant chunks, and a separate language model uses them to generate an answer.`,
                    definition: `<b>An embedding</b> is a model-generated numeric vector that represents the features or meaning of an input, allowing software to compare it with other inputs mathematically.`,
                    text1: `<b>Embeddings: full explanation</b>
An embedding is an ordered list of numbers generated by an embedding model from input such as a sentence, document chunk, image, or audio segment. The vector represents patterns the model learned from data. Similar content often maps to nearby vectors, but individual dimensions are not usually human-readable labels such as “refund” or “payment.”

<b>How semantic comparison works</b>
1. Send text to an embedding model.
2. The model returns a vector, for example <code>[0.12, -0.31, 0.84, ...]</code>.
3. Generate vectors for other text with the same compatible model.
4. Compare vectors with a measure such as cosine similarity, dot product, or Euclidean distance.
5. Use the similarity results to retrieve, group, or rank content.

The numbers above are illustrative; real embeddings can have hundreds or thousands of dimensions. Similarity means the model represents inputs as related, not that they are factually equivalent. Embeddings support search but do not generate answers or prove that a source is correct.

<b>Embeddings in a RAG workflow</b>
<span style="color:#ac4561">Source documents
    ↓
Extract text and split it into chunks
    ↓
Embed each chunk and store its vector,
text, and metadata in an index

User question
    ↓
Embed the question with the same model
    ↓
Search for similar chunk vectors
    ↓
Filter or rerank results as needed
    ↓
Provide relevant text and source details
to the language model as context
    ↓
Generate an answer grounded in that context</span>

At indexing time, store each chunk's text beside its vector and useful metadata, such as document name, page, or access scope. At query time, embed the question with the same embedding model and compatible settings, then retrieve the nearest eligible chunks. A vector database or vector index helps perform that search; it does not itself write the answer. The LLM generates the response using the retrieved text.

<b>Important design points</b>
Use the same embedding model and compatible configuration for indexed chunks and queries. Changing the embedding model may require rebuilding the index because vectors from different models or dimensions should not be compared as if they were in the same space. Chunk size, metadata filters, retrieval count, and optional reranking affect what context reaches the LLM. For private data, enforce permissions during retrieval.

Evaluate embeddings in the task they support: check whether relevant passages appear in the retrieved results for representative questions. Similarity scores are ranking signals, not confidence guarantees. Exact keyword search or a hybrid of keyword and vector search may work better for IDs, names, dates, and other exact matches.`,
                    code1: `# Install compatible packages:
# pip install langchain langchain-text-splitters
#   langchain-google-genai langchain-chroma chromadb
# Set GOOGLE_API_KEY in the environment; never hard-code it.

import os
from langchain_chroma import Chroma
from langchain_core.documents import Document
from langchain_core.prompts import ChatPromptTemplate
from langchain_google_genai import (
    ChatGoogleGenerativeAI,
    GoogleGenerativeAIEmbeddings,
)
from langchain_text_splitters import RecursiveCharacterTextSplitter

# 1. Example company knowledge base
documents = [
    Document(
        page_content=(
            "Employees receive 12 casual leave days per year. "
            "Leave requests are submitted through the HR portal."
        ),
        metadata={"source": "leave-policy.pdf", "department": "HR"},
    ),
    Document(
        page_content=(
            "Employees can request remote work through their manager. "
            "The manager reviews each request."
        ),
        metadata={"source": "remote-work-policy.pdf", "department": "HR"},
    ),
]

# 2. Split documents while preserving their source metadata
splitter = RecursiveCharacterTextSplitter(
    chunk_size=300,
    chunk_overlap=40,
)
chunks = splitter.split_documents(documents)

# 3. Embed chunks and index them in a vector store
embeddings = GoogleGenerativeAIEmbeddings(
    model="models/gemini-embedding-001"
)
vector_db = Chroma.from_documents(chunks, embedding=embeddings)
retriever = vector_db.as_retriever(search_kwargs={"k": 3})

# 4. At request time, retrieve context for the user's question
question = "How many casual leave days do employees receive?"
matches = retriever.invoke(question)
context = " | ".join(
    f"Source: {doc.metadata['source']}. {doc.page_content}"
    for doc in matches
)

# 5. Ask Gemini to answer from the retrieved evidence
prompt = ChatPromptTemplate.from_messages([
    ("system", "Answer only from the context. If it is insufficient, say so."),
    ("human", "Question: {question} | Context: {context}"),
])
gemini = ChatGoogleGenerativeAI(
    model=os.getenv("GEMINI_MODEL", "gemini-2.5-flash"),
    temperature=0,
)
answer = (prompt | gemini).invoke({
    "question": question,
    "context": context,
})

print("Answer:", answer.content)
print("Retrieved sources:", sorted({doc.metadata["source"] for doc in matches}))`
                }
            ]
        },
        {
            id: 1,
            section: "Vector Databases",
            title: "Vectors in LLM and AI",
            note: [
                {
                    interview: `<b>Interview answer:</b> A vector is an ordered list of numbers that represents data in a mathematical space. In AI, models use vectors to encode learned features, and systems can compare vectors with measures such as cosine similarity to find related items. The vector is a numerical representation, not a human-readable explanation or a guarantee that two items are factually equivalent.`,
                    definition: `<b>A vector in AI</b> is an ordered sequence of numeric values representing data or learned features in a multidimensional space, enabling mathematical comparison and operations.`,
                    text1: `In AI and Large Language Models, a vector is simply an ordered list of numbers (an array) that represents the <b>meaning</b> or <b>features</b> of a piece of data—such as a word, sentence, image, or audio file—in a high-dimensional mathematical space.
                    
                    Vectors are the fundamental bridge that allows computers to perform math and logic on human concepts like language, emotions, and objects.

                    In LLM/AI, a vector is a list of numbers that represents something in a mathematical space.
                    The important idea is:
<b>AI converts text, images, audio, etc. into vectors so that it can mathematically compare their meaning or characteristics.</b>

<b>First, what is a vector in mathematics?</b>
You may already know vectors from mathematics:
V=[3,4]
This vector has two dimensions:
X = 3
Y = 4

You can represent a point:

       Y
       ↑
       |
       |     &nbsp; &nbsp; &nbsp;  ● (3,4)
       |
       +----------------→ X
                    

       In AI, the same mathematical concept is used, but instead of 2 or 3 dimensions, we can have <b>hundreds or thousands</b> of dimensions.

For example:
[0.21, -0.73, 0.45, 0.12, ...]
That could be a vector representing a piece of text.
<b>What does a vector represent in AI?</b>
Suppose we have these sentences:
"I love dogs"

"I like puppies"

"I work with databases"

An AI embedding model can convert them into vectors:
"I love dogs"
      ↓
[0.21, 0.83, -0.14, 0.55, ...]

"I like puppies"
      ↓
[0.19, 0.79, -0.11, 0.51, ...]

"I work with databases"
      ↓
[-0.72, 0.13, 0.91, -0.44, ...]

The actual numbers are generated by the model.
The interesting part is that the first two vectors will generally be closer to each other than either is to the database sentence.
So AI can understand something like:
<b>"I love dogs"       ← close →       "I like puppies"


                  far away


"I work with databases"</b>

                    <b>What is a Vector Embedding?</b>
When people talk about vectors in AI, they are usually referring to vector embeddings.
Computers cannot understand words like <b>"apple"</b> or <b>"king"</b> directly; they only understand numbers. To solve this, an AI model (an embedding model) converts data into a vector.

<b>High-Dimensional Space</b>: Each number in the vector represents a specific hidden feature or characteristic learned by the model (e.g., <b>Is it alive? Is it edible? Is it formal?</b>). Modern LLMs use vectors with hundreds or thousands of dimensions (e.g., 1,536 dimensions for OpenAI's text-embedding-3-small).

`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Vector Database",
            note: [
                {
                    interview: `<b>Interview answer:</b> A vector database stores vector embeddings and provides indexes for similarity search. In RAG, an application can search for document chunks whose embeddings are close to a question embedding, then give those chunks to an LLM as context. Vector databases can also store metadata for filtering, but they do not generate answers or guarantee that retrieved content is correct.`,
                    definition: `<b>A vector database</b> is a data store optimized to store, index, and search vector embeddings, often alongside the original content and metadata, using similarity measures.`,
                    text1: `A <b>Vector Database</b> is a database designed to store and search <b>vectors (embeddings)</b> efficiently.
                    Vector Databases are especially important for <b>RAG</b>.

                    Vector databases are specialized data stores designed to handle high-dimensional vectors efficiently. In the context of AI and Large Language Models (LLMs), they serve as the long-term memory, enabling systems to perform tasks like semantic search, recommendation, and Retrieval-Augmented Generation (RAG).

                    <b>Why Vector Databases are Essential for LLMs</b>
    <b>Knowledge Limitations</b>: LLMs are trained on static datasets with a fixed cutoff date and lack domain-specific or private data.
    <b>Context Windows</b>: While context windows are expanding, passing an entire enterprise database or document repository into every prompt is computationally inefficient and expensive.
    <b>Semantic Understanding</b>: Traditional databases search using exact keyword matches. Vector databases understand meaning, retrieving relevant information even if the exact words differ.
                    
    <b>Why do we need a Vector Database?</b>
Suppose you have 10,000 PDF documents containing information about your company.
A user asks:
"What is our employee leave policy?"
We don't want to send all 10,000 documents to the LLM.
Instead:
<span style="color:#ac4561"> PDF Documents
     ↓
   Chunking
     ↓
  Embeddings
     ↓
   Vectors
     ↓
Vector Database
</span>
When the user asks a question:
<span style="color:#ac4561">  User Question
     ↓
Question Embedding
     ↓
Vector Database
     ↓
Find similar chunks
     ↓
Relevant Context
     ↓
LLM
     ↓
Answer
</span> That's the core of RAG.

<b>What exactly is stored?</b>
Suppose we have this text:
"Employees are entitled to 20 days of annual leave."
An embedding model converts it into something like:
[0.21, -0.45, 0.78, 0.12, ...]
In reality, the vector could have hundreds or thousands of dimensions.
The database stores something conceptually like:
<span style="color:#ac4561">  ID: 101
Text:
"Employees are entitled to 20 days of annual leave."
Vector:
[0.21, -0.45, 0.78, 0.12, ...]
</span>
Usually, you also store <b>metadata</b>:
<span style="color:#ac4561"> {
    "document": "employee_policy.pdf",
    "page": 12,
    "department": "HR",
    "text": "Employees are entitled to 20 days of annual leave."
}</span>

<b>How does searching work?</b>
Suppose the user asks:
"How many vacation days can an employee take?"

The question is converted into an embedding:
"How many vacation days can an employee take?"
                ↓
[0.19, -0.41, 0.75, 0.15, ...]

The Vector Database compares this vector with stored vectors.
It may find:
Similarity Score<span style="color:#ac4561">
Annual leave policy       0.94
Employee benefits         0.82
Work from home policy     0.31
Salary policy             0.18</span>
So it returns:
Annual leave policy
The important concept is:
Vector databases search based on semantic similarity rather than simply matching exact words.

For example:
"vacation days"
and
"annual leave entitlement"
can be recognized as semantically related even though the words are different.

<b>Vector Database vs Normal Database</b>
A normal database is excellent for structured queries:
<span style="color:#ac4561">
SELECT *
FROM employees
WHERE department = 'HR';</span>

A vector database is designed for similarity searches:
<span style="color:#ac4561">Find documents whose meaning is most similar
to:
"What is the employee vacation policy?"</span>

Think of it like this:
Database	Best for
PostgreSQL	Structured data
MySQL	Structured data
MongoDB	Documents
Vector DB	Semantic similarity
Redis	Caching + various data structures
Elasticsearch	Search + text/vector search
Modern databases such as PostgreSQL with pgvector can also perform vector search, so you don't always need a dedicated vector database.

Vector DB <b>Semantic similarity</b>

<b>Popular Vector Databases</b>
You'll commonly encounter:
=> Pinecone
=> Chroma
=> Weaviate
=> Milvus
=> Qdrant
=> FAISS
=> pgvector

For your learning journey, I recommend starting with:
<b>Beginner</b>
Chroma
Very easy to understand locally.
<b>Next
FAISS</b>
Excellent for understanding vector similarity/search fundamentals.
Production
Learn:
<b>Qdrant / Pinecone / Weaviate / pgvector</b>
You don't need to master all of them. Understanding the concepts is more important.

LangChain can help connect these components.
For example:
<span style="color:#ac4561"> PDF
 ↓
Document Loader
 ↓
Text Splitter
 ↓
Embedding Model
 ↓
Vector Store
 ↓
Retriever
 ↓
LLM</span>
<div style="font-family: monospace;
  white-space: pre;
  line-height: 1.4;
  max-width: 100%;
  overflow-x: auto;">    
                YOUR KNOWLEDGE
                     │
          ┌──────────┴──────────┐
          │                     │
        PDFs                Database
        Docs                Websites
          │
          ↓
       Chunking
          ↓
      Embeddings
          ↓
        Vectors
          ↓
   Vector Database
          │
          ↓
       Retriever
          │
          ↓
        LangChain
          │
          ↓
         LLM
          │
          ↓
        Answer
        </div>
`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Vector vs Embedding",
            note: [
                {
                    interview: `<b>Interview answer:</b> A vector is any ordered list of numbers. An embedding is a particular kind of vector produced by a model to represent learned features of data, such as text or images. So every embedding is a vector, but not every vector is an embedding. Embeddings can be compared when they were produced in a compatible vector space, which is why they are useful for semantic search and RAG.`,
                    definition: `<b>Vector:</b> an ordered numeric sequence. <b>Embedding:</b> a vector generated by a model to represent learned characteristics of an input so that related inputs can be compared mathematically.`,
                    text1: `<b>Vector vs. Embedding</b>
<b>What is a vector?</b>
A vector is an ordered list of numbers. In mathematics, <code>[3, 4]</code> can represent a point or direction in two dimensions. In software, vectors can also hold model outputs, coordinates, measurements, or other numeric values.

<b>What is an embedding?</b>
An embedding is a numeric representation generated by a model from input such as text, an image, or audio. It is designed to encode learned features of that input. For text embeddings, related content often has vectors that are close under a suitable similarity measure. Individual dimensions usually do not correspond to clear, human-readable concepts.

<b>The key distinction</b>
Every embedding is represented as a vector, but not every vector is an embedding. A vector is the general numeric structure; an embedding is a vector with a specific purpose and origin: representing an input using a model.

<table>
<thead><tr><th>Concept</th><th>Vector</th><th>Embedding</th></tr></thead>
<tbody>
<tr><td>Meaning</td><td>An ordered sequence of numbers.</td><td>A model-generated vector representation of input data.</td></tr>
<tr><td>How it is made</td><td>Can be entered, measured, calculated, or generated.</td><td>Produced by an embedding model.</td></tr>
<tr><td>Purpose</td><td>General mathematical representation.</td><td>Encodes learned features so software can compare or retrieve related inputs.</td></tr>
<tr><td>Example</td><td><code>[3, 4]</code> as a 2D coordinate.</td><td>A long vector returned for a sentence by an embedding model.</td></tr>
</tbody>
</table>

The numbers in an embedding are not a translation of each word into a readable label. They form a point in a learned, multi-dimensional space. Similarity scores indicate how the model represents two inputs as related; they do not prove the inputs are identical or factually equivalent. Use compatible embedding models and dimensions when comparing vectors.

<b>How embeddings are used in RAG</b>
<span style="color:#ac4561">Document chunks
    ↓
Embedding model creates a vector for each chunk
    ↓
Store each vector with its original text and metadata

User question
    ↓
The same embedding model creates a query vector
    ↓
Compare the query vector with stored vectors
    ↓
Retrieve relevant text chunks
    ↓
Give those chunks to an LLM as context
    ↓
Generate an answer</span>

A vector database or index stores and searches the vectors. The embedding model creates the representations; the database does not create embeddings or generate the final answer. Similarity search is one retrieval option; keyword or hybrid search may be more suitable for exact names, IDs, or phrases.`,
                    code1: `# Install langchain-google-genai and set GOOGLE_API_KEY
# as an environment variable; do not hard-code credentials.
from math import sqrt
from langchain_google_genai import GoogleGenerativeAIEmbeddings

embedding_model = GoogleGenerativeAIEmbeddings(
    model="models/gemini-embedding-001"
)

documents = [
    "Customers may request a refund within 30 days.",
    "A refund is available up to 30 days after purchase.",
    "Employees can request remote work through their manager.",
]
document_vectors = embedding_model.embed_documents(documents)

question = "How long do I have to get my money back?"
query_vector = embedding_model.embed_query(question)

def cosine_similarity(first: list[float], second: list[float]) -> float:
    dot = sum(a * b for a, b in zip(first, second))
    magnitude = sqrt(sum(a * a for a in first)) * sqrt(
        sum(b * b for b in second)
    )
    return dot / magnitude if magnitude else 0.0

ranked = sorted(
    (
        (cosine_similarity(query_vector, vector), text)
        for text, vector in zip(documents, document_vectors)
    ),
    reverse=True,
)

for score, text in ranked:
    print(f"{score:.3f}: {text}")`
                }
            ]
        },
        {
            id: 1,
            section: "Tool Calling",
            title: "what are problem-solving skills",
            note: [
                {
                    text1: `What is Python?`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            section: "Agents",
            title: "what are problem-solving skills",
            note: [
                {
                    text1: `What is Python?`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            section: "Ollama",
            title: "Ollama",
            note: [
                {
                    text1: `<b>Ollama + LangChain Setup</b>
<b>1. Install Ollama</b>
On Ubuntu, we installed Ollama using Snap:
<span style="color:#ac45ac"> sudo snap install ollama </span>
Verify:
<span style="color:#ac45ac">ollama --version</span>

<b>2. Start Ollama</b>
Your Snap installation automatically provides an Ollama service.
Check:
<span style="color:#ac45ac"> snap services ollama </span>
You should see:
<span style="color:#ac45ac"> Service          Startup  Current  Notes
ollama.listener  enabled  active   - </span>
<b>Important</b>
Because the Snap service is already running, don't manually run:
<span style="color:#ac45ac"> ollama serve </span>
If you do, you may see:
bind: address already in use
That simply means port 11434 is already being used by Ollama.

<b>3. Download Llama 3.2</b>
Run:
<span style="color:#ac45ac"> ollama pull llama3.2 </span>
Verify:
<span style="color:#ac45ac"> ollama list </span>
You should see something similar to: <span style="color:#ac45ac">
NAME               ID              SIZE
llama3.2:latest    a80c4f17acd5    2.0 GB </span>
Your model is: <span style="color:#ac45ac">
Llama 3.2
3.2B parameters
Q4_K_M quantization </span>

<b>4. Test Ollama Directly</b>
Before connecting LangChain, we tested the model directly:
<span style="color:#ac45ac"> ollama run llama3.2 </span>

You'll get:
>>>
Then type:
Say hello.
Example:
>>> Say hello.
Hello.
You can also test:
>>> how are you
and Llama will respond.
This confirms:
<span style="color:#ac45ac">
Ollama       ✅
Llama 3.2    ✅
LLM inference ✅ </span>

<b>5. Test Ollama API</b>
We also checked that the Ollama API was available:
<span style="color:#ac45ac"> curl http://localhost:11434/api/tags </span>
This returned information about:
<span style="color:#ac45ac"> llama3.2:latest </span>
This confirms that Ollama is running on:
<span style="color:#ac45ac"> localhost:11434</span>

<b>6. Install LangChain</b>
From your project directory:
<span style="color:#ac45ac"> cd ~/project/python/LangChain </span>
Install:
<span style="color:#ac45ac">pip install langchain langchain-ollama</span>
We successfully installed: <span style="color:#ac45ac">
langchain       0.2.17
langchain-core  0.2.43
langchain-ollama 0.1.3 </span>

<b>7. Create the Python Program</b>
Create:
test_chain.py
Add:
<span style="color:#ac45ac">from langchain_core.prompts import ChatPromptTemplate
from langchain_ollama import ChatOllama
from langchain_core.output_parsers import StrOutputParser

# 1. Create Prompt
prompt = ChatPromptTemplate.from_template(
    "Explain {topic} in simple words."
)

# 2. Create LLM
model = ChatOllama(
    model="llama3.2"
)

# 3. Create Output Parser
parser = StrOutputParser()

# 4. Create LCEL Chain
chain = prompt | model | parser

# 5. Execute Chain
result = chain.invoke({
    "topic": "Vector Database"
})

# 6. Print Result
print(result) </span>

<b>8. Run the Program</b>
Run: <span style="color:#ac45ac"> python3 test_chain.py </span>
Your Llama 3.2 model generated the explanation of Vector Database successfully.
So our application is:
            <span style="color:#ac45ac">  Python Program
                    │
                    ▼
            ChatPromptTemplate
                    │
                    ▼
                   \`|\`
                    │
                    ▼
              ChatOllama
                    │
                    ▼
               Llama 3.2
                    │
                    ▼
                   \`|\`
                    │
                    ▼
             StrOutputParser
                    │
                    ▼
               Final Answer </span>

<b>9. What We Learned </b>
This one program introduced several important LangChain concepts.
<b>Prompt Template</b>
<span style="color:#ac45ac"> prompt = ChatPromptTemplate.from_template(
    "Explain {topic} in simple words."
) </span>
<i>{topic}</i> is a variable.
We provide its value here:
{
    "topic": "Vector Database"
}
<b>Model</b>
<span style="color:#ac45ac"> model = ChatOllama(
    model="llama3.2"
) </span>
This tells LangChain:
Use the locally running Ollama Llama 3.2 model.
<b>Output Parser</b>
<span style="color:#ac45ac">  parser = StrOutputParser() </span>
The LLM returns an <b>AIMessage</b>.
The parser extracts the actual text from that response.
Conceptually:
<span style="color:#ac45ac"> AIMessage
    ↓
StrOutputParser
    ↓
String </span>

<b> 10. LCEL</b>
This is the most important line:
<span style="color:#ac45ac">  chain = prompt | model | parser </span>
This is LCEL — LangChain Expression Language.
The <b>|</b> means:

Output of A → Input of B
Therefore:
<span style="color:#ac45ac">  prompt | model | parser </span>
means:
<span style="color:#ac45ac">  Prompt
  ↓
Model
  ↓
Parser </span>

<b>11. Runnable</b>
Each component participates in the Runnable pipeline:
<span style="color:#ac45ac">  ChatPromptTemplate
       ↓
    Runnable

ChatOllama
       ↓
    Runnable

StrOutputParser
       ↓
    Runnable </span>
And the entire chain is also executable:
<span style="color:#ac45ac"> chain.invoke(...) </span>

<a href="https://github.com/anand-developer01/python-programs/tree/main/LangChainOllama/JSONSubjectNotesAgent" target="_blank">JSON file containing your subject notes AI agent</a>`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "what are problem-solving skills",
            note: [
                {
                    text1: `What is Python?`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            section: "LangGraph",
            title: "what are problem-solving skills",
            note: [
                {
                    text1: `What is Python?`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            section: "Build Projects",
            title: "what are problem-solving skills",
            note: [
                {
                    text1: `What is Python?`,
                    code1: ``
                }
            ]
        },



    ]
}

export { pythonData };
export default pythonData;