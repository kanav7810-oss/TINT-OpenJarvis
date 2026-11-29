# TINT on OpenJarvis

This fork uses OpenJarvis as the full assistant framework instead of
reimplementing its modules inside the older TINT shell. The upstream framework
already includes local/cloud engines, model selection, typed tool agents,
long-running and scheduled agents, memory, connectors, traces, evaluations,
and opt-in learning workflows. See the upstream [README](https://github.com/open-jarvis/OpenJarvis/blob/main/README.md).

TINT changes in this fork:

- quiet, warm-neutral dark theme and TINT identity;
- persistent top-right model/provider picker; opens the installed/cloud/local
  model palette;
- proactive agents remain opt-in; use them only for a specific user-approved
  reminder or meeting alert;
- local inference stays the default path when a local model is installed;
- preserve OpenJarvis attribution and Apache-2.0 license.

The framework contains substantial research and desktop capabilities. They
remain governed by OpenJarvis's permission, connector, and agent settings; this
fork does not silently enable accounts, scheduled jobs, external messages, or
learning/training.
