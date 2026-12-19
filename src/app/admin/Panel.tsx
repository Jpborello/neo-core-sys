"use client";

import { useState, type FormEvent } from "react";
import s from "./panel.module.css";
import Laboratory from "./Laboratory";
import Integrations from "./Integrations";
import ReplyControl from "./ReplyControl";
import { companyModel, defaultCompanyModel } from "./model.mjs";

type Company = { id: string; name: string; slug: string; active: boolean };
type Bot = {
  id: string;
  name: string;
  instructions: string;
  model: string | null;
  enabled: boolean;
};
type Doc = { id: string; title: string; content: string; enabled: boolean };
type Detail = {
  bots: Bot[];
  docs: Doc[];
  phones: { phone_number_id: string; display_phone: string; status: string }[];
  messages: {
    phone_number_id: string;
    chat: string;
    role: string;
    content: string;
    created_at: string;
  }[];
  usage: {
    source?: string;
    model: string;
    input_tokens: number;
    output_tokens: number;
    cost_usd: number | null;
    created_at: string;
  }[];
};
const empty: Detail = {
  bots: [],
  docs: [],
  phones: [],
  messages: [],
  usage: [],
};
const examples = [
  { id: "a", slug: "muebles-sur", name: "Muebles Sur", active: true },
  { id: "b", slug: "estudio-alba", name: "Estudio Alba", active: true },
];
const samples: Record<string, Detail> = {
  a: {
    bots: [
      {
        id: "1",
        name: "Sofía",
        model: null,
        instructions:
          "Ayudá a elegir muebles según las medidas y el presupuesto. Consultá la localidad antes de ofrecer envío.",
        enabled: true,
      },
    ],
    docs: [
      {
        id: "2",
        title: "Entregas",
        content: "En Rosario entregamos de lunes a viernes, de 9 a 17.",
        enabled: true,
      },
    ],
    phones: [
      { phone_number_id: "1", display_phone: "Línea de muestra", status: "ok" },
    ],
    messages: [
      {
        phone_number_id: "1",
        chat: "Demo 01",
        role: "user",
        content: "¿Hacen entregas en Rosario?",
        created_at: "2026-12-19T12:00:00Z",
      },
    ],
    usage: [
      {
        model: "Modelo de muestra",
        input_tokens: 820,
        output_tokens: 120,
        cost_usd: 0.002,
        created_at: "2026-12-19T12:01:00Z",
      },
    ],
  },
  b: {
    ...empty,
    bots: [
      {
        id: "3",
        name: "Luna",
        model: null,
        instructions: "Orientá sobre servicios y horarios del estudio.",
        enabled: false,
      },
    ],
  },
};
const tabs = [
  "Asistentes",
  "Conocimiento",
  "WhatsApp",
  "Mensajes",
  "Consumo",
  "Probar asistente",
  "Integraciones",
];
const date = (value: string) =>
  new Date(value).toLocaleString("es-AR", {
    dateStyle: "short",
    timeStyle: "short",
  });

export default function Panel({ demo }: { demo: boolean }) {
  const [token, setToken] = useState("");
  const [link, setLink] = useState<{ client: string; url: string } | null>(
    null,
  );
  const [login, setLogin] = useState(true);
  const [companies, setCompanies] = useState<Company[]>(demo ? examples : []);
  const [records, setRecords] = useState<Record<string, Detail>>(
    demo ? samples : {},
  );
  const [selected, setSelected] = useState(demo ? "a" : "");
  const [tab, setTab] = useState(0);
  const [edit, setEdit] = useState<string | null>(null);
  const [filter, setFilter] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const company = companies.find((c) => c.id === selected);
  const detail = records[selected] || empty;
  const own = company?.slug === "neo-core-sys";
  const bot = detail.bots.find((b) => b.id === edit);
  const doc = detail.docs.find((d) => d.id === edit);
  const rows = tab === 0 ? detail.bots : detail.docs;
  const visible = companies.filter((c) =>
    c.name.toLowerCase().includes(filter.toLowerCase()),
  );

  async function api(action: string, data: object = {}, key = token) {
    const res = await fetch("/admin/api", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(key && { Authorization: "Bearer " + key }),
      },
      body: JSON.stringify({ action, ...data }),
    });
    if (res.status === 424)
      throw Error("Conectá primero la tienda desde Integraciones.");
    if (res.status === 409) throw Error("Ese identificador ya está en uso.");
    if (res.status === 403)
      throw Error("No tenés permiso para esta operación.");
    if (res.status === 429)
      throw Error("Demasiados intentos. Probá más tarde.");
    if (res.status === 401 && token) window.location.reload();
    if (!res.ok)
      throw Error(
        res.status === 401
          ? "Correo o contraseña incorrectos."
          : res.status === 404
            ? "Acceso o registro no disponible."
            : "No se pudo completar la operación. Revisá los datos y la conexión.",
      );
    return res.json();
  }
  async function run(fn: () => Promise<void>) {
    setBusy(true);
    setNotice("");
    try {
      await fn();
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "Error de conexión.");
    } finally {
      setBusy(false);
    }
  }
  function select(id: string) {
    return run(async () => {
      if (token) setRecords({ [id]: await api("detail", { client: id }) });
      setSelected(id);
      setTab(0);
      setEdit(null);
    });
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = Object.fromEntries(
      new FormData(event.currentTarget),
    ) as Record<string, string>;
    return run(async () => {
      if (login) {
        const { companies: list, token: session } = await api("login", values);
        setRecords({});
        setCompanies(list);
        setSelected("");
        setToken(session);
        setLogin(false);
        setFilter("");
        setEdit(null);
        setTab(0);
      } else if (edit === "company") {
        const created: Company = token
          ? await api("create", values)
          : {
              id: crypto.randomUUID(),
              name: values.name,
              slug: values.slug,
              active: true,
            };
        if (
          companies.some((c) => c.slug === created.slug) ||
          created.slug === "neo-core-sys"
        )
          throw Error("Identificador reservado o repetido.");
        setCompanies([...companies, created]);
        setSelected(created.id);
        setFilter("");
        setTab(0);
        setEdit(null);
        setNotice("Empresa creada sin línea vinculada.");
      } else {
        const data = {
          ...values,
          enabled: values.enabled === "on",
          id: edit || undefined,
          client: selected,
        };
        if (token) {
          await api(tab === 0 ? "bot" : "doc", data);
          setEdit(null);
          const result = await api("detail", { client: selected }).catch(
            () => null,
          );
          if (!result)
            throw Error(
              "Guardado. Volvé a seleccionar la empresa para actualizar.",
            );
          setRecords({ [selected]: result });
        } else {
          const key = tab === 0 ? "bots" : "docs";
          const updated = [
            { ...data, id: edit || crypto.randomUUID() },
            ...rows.filter((r) => r.id !== edit),
          ];
          setRecords({ ...records, [selected]: { ...detail, [key]: updated } });
        }
        setEdit(null);
        setNotice("Cambios guardados.");
      }
    });
  }

  return (
    <div className={s.panel}>
      <header>
        <strong>
          Neo Core <i>IA</i>
        </strong>
        <small>
          {login
            ? "Acceso privado"
            : token
              ? "Administración"
              : "Demo local · datos ficticios · cambios temporales"}
        </small>
        {!login && (
          <button
            disabled={busy}
            onClick={() =>
              token
                ? run(async () => {
                    await api("logout");
                    window.location.reload();
                  })
                : (setLogin(true), setNotice(""))
            }
          >
            {token ? "Cerrar sesión" : "Acceder al panel"}
          </button>
        )}
      </header>
      <fieldset disabled={busy}>
        {login ? (
          <form method="post" onSubmit={submit} className={s.login}>
            <h1>Administración</h1>
            <label>
              Correo electrónico
              <input
                required
                type="email"
                name="email"
                autoComplete="username"
              />
            </label>
            <label>
              Contraseña
              <input
                required
                type="password"
                name="password"
                autoComplete="current-password"
              />
            </label>
            <button className={s.primary}>Ingresar</button>
            {demo && (
              <button
                type="button"
                onClick={() => {
                  setLogin(false);
                  setNotice("");
                }}
              >
                Explorar demo local
              </button>
            )}
            <p role="status">{busy ? "Ingresando…" : notice}</p>
          </form>
        ) : (
          <div className={s.grid}>
            <aside>
              <small>Empresas · {companies.length}</small>
              <input
                aria-label="Buscar empresa"
                placeholder="Buscar empresa…"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
              {visible.map((c) => (
                <button
                  aria-pressed={c.id === selected && edit !== "company"}
                  key={c.id}
                  onClick={() => select(c.id)}
                >
                  {c.name}
                </button>
              ))}
              {!visible.length && <p>Sin resultados</p>}
              <button
                onClick={() => {
                  setEdit("company");
                  setNotice("");
                }}
              >
                ＋ Nueva empresa
              </button>
            </aside>
            <section>
              <p role="status">{busy ? "Procesando…" : notice}</p>
              {edit === "company" ? (
                <form onSubmit={submit}>
                  <h1>Nueva empresa</h1>
                  <label>
                    Nombre comercial
                    <input name="name" required maxLength={100} />
                  </label>
                  <label>
                    Identificador
                    <input
                      name="slug"
                      required
                      maxLength={60}
                      placeholder="muebles-sur"
                      pattern="[a-z0-9]+(-[a-z0-9]+)*"
                    />
                  </label>
                  <p>
                    Usá minúsculas, números y guiones. El alta no conecta
                    WhatsApp.
                  </p>
                  <div>
                    <button className={s.primary}>Crear empresa</button>{" "}
                    <button type="button" onClick={() => setEdit(null)}>
                      Cancelar
                    </button>
                  </div>
                </form>
              ) : company ? (
                <>
                  <small>
                    {company.active ? "Empresa activa" : "Empresa inactiva"} ·{" "}
                    {company.slug}
                  </small>
                  <h1>{company.name}</h1>
                  <nav>
                    {tabs.map((name, i) => (
                      <button
                        key={name}
                        aria-pressed={tab === i}
                        onClick={() => {
                          setTab(i);
                          setEdit(null);
                          setNotice("");
                          setLink(null);
                          if (i === 4 && token)
                            run(async () => {
                              const usage = await api("usage", {
                                client: selected,
                              });
                              setRecords({ [selected]: { ...detail, usage } });
                            });
                          if (i === 2 && token && company.active && !own) {
                            run(async () => {
                              const { url } = await api("link", {
                                client: company.id,
                              });
                              setLink({ client: company.id, url });
                            });
                          }
                        }}
                      >
                        {name}
                      </button>
                    ))}
                  </nav>
                  {own && (
                    <p>
                      Neo Core Sys · Solo lectura. El asistente propio usa su
                      configuración original.
                    </p>
                  )}
                  {tab < 2 &&
                    (edit !== null ? (
                      <form key={tab + edit} onSubmit={submit}>
                        {tab === 0 ? (
                          <>
                            <label>
                              Nombre del asistente
                              <input
                                name="name"
                                required
                                maxLength={80}
                                defaultValue={bot?.name}
                              />
                            </label>
                            <label>
                              Instrucciones
                              <textarea
                                name="instructions"
                                required
                                maxLength={6000}
                                defaultValue={bot?.instructions}
                              />
                            </label>
                            <label>
                              Modelo de OpenRouter
                              <input
                                name="model"
                                maxLength={120}
                                placeholder={defaultCompanyModel}
                                defaultValue={companyModel(bot?.model)}
                              />
                            </label>
                          </>
                        ) : (
                          <>
                            <label>
                              Título
                              <input
                                name="title"
                                required
                                maxLength={120}
                                defaultValue={doc?.title}
                              />
                            </label>
                            <label>
                              Contenido
                              <textarea
                                name="content"
                                required
                                maxLength={12000}
                                defaultValue={doc?.content}
                              />
                            </label>
                          </>
                        )}
                        <label>
                          <input
                            type="checkbox"
                            name="enabled"
                            defaultChecked={bot?.enabled ?? doc?.enabled}
                          />{" "}
                          Habilitar
                        </label>
                        <div>
                          <button className={s.primary}>Guardar</button>{" "}
                          <button type="button" onClick={() => setEdit(null)}>
                            Cancelar
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        {!own && (
                          <button
                            className={s.primary}
                            onClick={() => {
                              setEdit("");
                              setNotice("");
                            }}
                          >
                            ＋{" "}
                            {tab === 0 ? "Nuevo asistente" : "Nuevo documento"}
                          </button>
                        )}
                        {tab === 0 &&
                          detail.bots.filter((b) => b.enabled).length > 1 && (
                            <p>
                              Con varios asistentes habilitados, cada chat
                              necesita una asignación explícita.
                            </p>
                          )}
                        {!rows.length && (
                          <p>Sin registros para esta empresa.</p>
                        )}
                        {rows.map((row) => (
                          <article key={row.id}>
                            <small>
                              {row.enabled ? "Habilitado" : "Desactivado"}
                            </small>
                            <h2>{"name" in row ? row.name : row.title}</h2>
                            <p>
                              {"instructions" in row
                                ? row.instructions
                                : row.content}
                            </p>
                            {!own && (
                              <button
                                onClick={() => {
                                  setEdit(row.id);
                                  setNotice("");
                                }}
                              >
                                Editar
                              </button>
                            )}
                          </article>
                        ))}
                      </>
                    ))}
                  {tab === 2 && token && !own && company.active && (
                    <ReplyControl
                      key={selected}
                      bots={detail.bots}
                      request={(data) =>
                        api("control", { ...data, client: selected })
                      }
                    />
                  )}
                  {tab === 2 && !own && (
                    <article>
                      <h2>Vinculá tu WhatsApp con el método oficial de Meta</h2>
                      {!token ? (
                        <p>Los enlaces están disponibles en el panel real.</p>
                      ) : !company.active ? (
                        <p>La empresa está inactiva.</p>
                      ) : link?.client === company.id ? (
                        <>
                          <p>
                            Este enlace es exclusivo de {company.name}.
                            Compartilo solo con quien administra su WhatsApp
                            Business.
                          </p>
                          <div className={s.actions}>
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Vincular WhatsApp ↗
                            </a>
                            <button
                              onClick={() =>
                                run(async () => {
                                  await navigator.clipboard.writeText(link.url);
                                  setNotice("Enlace copiado.");
                                })
                              }
                            >
                              Copiar enlace
                            </button>
                          </div>
                        </>
                      ) : (
                        <p>
                          {busy
                            ? "Buscando enlace…"
                            : "Volvé a abrir WhatsApp para reintentar."}
                        </p>
                      )}
                    </article>
                  )}
                  {tab === 2 &&
                    (detail.phones.length ? (
                      detail.phones.map((p) => (
                        <article key={p.phone_number_id}>
                          <h2>{p.display_phone || "Número sin identificar"}</h2>
                          <p>
                            {p.status === "ok"
                              ? "Conexión registrada"
                              : "Error de conexión"}
                          </p>
                        </article>
                      ))
                    ) : (
                      <p>Sin números vinculados.</p>
                    ))}
                  {tab === 3 && (
                    <>
                      <p>Últimos 50 mensajes de las líneas vinculadas.</p>
                      {!detail.messages.length && <p>Sin mensajes.</p>}
                      {detail.messages.map((m, i) => (
                        <article key={i}>
                          <small>
                            {date(m.created_at)} ·{" "}
                            {
                              detail.phones.find(
                                (p) => p.phone_number_id === m.phone_number_id,
                              )?.display_phone
                            }{" "}
                            · {m.chat} ·{" "}
                            {m.role === "human"
                              ? "Equipo"
                              : m.role === "assistant"
                                ? "Asistente"
                                : "Cliente"}
                          </small>
                          <p>{m.content}</p>
                        </article>
                      ))}
                    </>
                  )}
                  {tab === 6 &&
                    (own || !token || !company.active ? (
                      <p>
                        Disponible para empresas activas de clientes en el panel
                        real.
                      </p>
                    ) : (
                      <Integrations
                        key={selected}
                        request={(data) =>
                          api("store", { ...data, client: selected })
                        }
                      />
                    ))}
                  {tab === 5 && (
                    <Laboratory
                      key={selected}
                      bots={detail.bots}
                      demo={!token}
                      allowCatalog={!own && company.active}
                      send={(data) => api("lab", { ...data, client: selected })}
                    />
                  )}
                  {tab === 4 &&
                    (detail.usage.length ? (
                      <>
                        <small>
                          Últimas {detail.usage.length} solicitudes registradas
                        </small>
                        <h2>
                          {detail.usage.reduce(
                            (n, u) => n + u.input_tokens + u.output_tokens,
                            0,
                          )}{" "}
                          tokens
                        </h2>
                        <p>
                          Costo informado de IA · USD{" "}
                          {Number(
                            detail.usage
                              .reduce((sum, u) => sum + (u.cost_usd ?? 0), 0)
                              .toFixed(9),
                          )}{" "}
                          ·{" "}
                          {
                            detail.usage.filter((u) => u.cost_usd == null)
                              .length
                          }{" "}
                          sin precio
                        </p>
                        {detail.usage.map((u, i) => (
                          <article key={i}>
                            {u.source === "lab"
                              ? "Laboratorio"
                              : u.source === "whatsapp"
                                ? "WhatsApp"
                                : "Otro"}{" "}
                            · {date(u.created_at)} · {u.model} ·{" "}
                            {u.input_tokens + u.output_tokens} tokens ·{" "}
                            {u.cost_usd == null
                              ? "Costo desconocido"
                              : "USD " + u.cost_usd}
                          </article>
                        ))}
                      </>
                    ) : (
                      <p>Todavía no hay consumos registrados.</p>
                    ))}
                </>
              ) : (
                <h1>
                  {companies.length
                    ? "Elegí una empresa o creá una nueva"
                    : "Creá tu primera empresa"}
                </h1>
              )}
            </section>
          </div>
        )}
      </fieldset>
    </div>
  );
}
