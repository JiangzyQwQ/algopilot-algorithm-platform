from __future__ import annotations

import argparse
import json
from pathlib import Path

from datasets import Dataset
from peft import LoraConfig, get_peft_model
from transformers import AutoModelForCausalLM, AutoTokenizer, DataCollatorForLanguageModeling, Trainer, TrainingArguments


def load_jsonl(path: Path) -> Dataset:
    rows = []
    with path.open("r", encoding="utf-8") as file:
        for line in file:
            if line.strip():
                rows.append(json.loads(line))
    return Dataset.from_list(rows)


def format_sample(sample: dict[str, str]) -> str:
    return (
        "### 指令\n"
        f"{sample['instruction']}\n\n"
        "### 输入\n"
        f"{sample['input']}\n\n"
        "### 输出\n"
        f"{sample['output']}"
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Train a small LoRA adapter for AlgoPilot code assistant.")
    parser.add_argument("--model", required=True, help="Base model path or Hugging Face id, e.g. Qwen/Qwen2.5-0.5B-Instruct")
    parser.add_argument("--data", default="data/lora_train.jsonl", help="Instruction tuning jsonl file.")
    parser.add_argument("--output", default="models/lora-algo-assistant", help="Output adapter directory.")
    parser.add_argument("--max-steps", type=int, default=80)
    parser.add_argument("--batch-size", type=int, default=1)
    parser.add_argument("--lr", type=float, default=2e-4)
    args = parser.parse_args()

    tokenizer = AutoTokenizer.from_pretrained(args.model, trust_remote_code=True)
    if tokenizer.pad_token is None:
        tokenizer.pad_token = tokenizer.eos_token

    model = AutoModelForCausalLM.from_pretrained(args.model, trust_remote_code=True)
    config = LoraConfig(
        r=8,
        lora_alpha=16,
        lora_dropout=0.05,
        bias="none",
        task_type="CAUSAL_LM",
        target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
    )
    model = get_peft_model(model, config)

    dataset = load_jsonl(Path(args.data))

    def tokenize(sample: dict[str, str]) -> dict[str, list[int]]:
        text = format_sample(sample)
        tokenized = tokenizer(text, truncation=True, max_length=1024)
        tokenized["labels"] = tokenized["input_ids"].copy()
        return tokenized

    tokenized_dataset = dataset.map(tokenize, remove_columns=dataset.column_names)
    training_args = TrainingArguments(
        output_dir=args.output,
        per_device_train_batch_size=args.batch_size,
        gradient_accumulation_steps=4,
        learning_rate=args.lr,
        max_steps=args.max_steps,
        logging_steps=10,
        save_steps=args.max_steps,
        save_total_limit=1,
        report_to=[],
    )
    trainer = Trainer(
        model=model,
        args=training_args,
        train_dataset=tokenized_dataset,
        data_collator=DataCollatorForLanguageModeling(tokenizer=tokenizer, mlm=False),
    )
    trainer.train()
    model.save_pretrained(args.output)
    tokenizer.save_pretrained(args.output)
    print(f"LoRA adapter saved to {args.output}")


if __name__ == "__main__":
    main()
