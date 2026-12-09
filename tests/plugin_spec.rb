# frozen_string_literal: true

require 'time'

# Calendar XL RSpec suite, run with `./bin/trmnlp test --report report`.
# Docs: https://github.com/usetrmnl/trmnlp/blob/main/docs/testing.md
RSpec.describe 'Calendar XL' do
  let(:now) { Time.now.utc }

  let(:sample_calendar) do
    t_now_start = now - 1200
    t_now_end   = now + 2400
    t_next_start = now + 3600
    t_next_end   = now + 7200
    t_later_start = now + 10_800
    t_later_end   = now + 14_400

    {
      'events' => [
        {
          'summary' => 'Team Standup',
          'all_day' => false,
          'status' => 'confirmed',
          'calname' => 'Work Calendar',
          'start' => t_now_start.strftime('%-I:%M %p'),
          'end' => t_now_end.strftime('%-I:%M %p'),
          'start_full' => t_now_start.iso8601,
          'end_full' => t_now_end.iso8601,
          'date_time' => t_now_start.iso8601
        },
        {
          'summary' => 'Design Review',
          'all_day' => false,
          'status' => 'confirmed',
          'calname' => 'Work Calendar',
          'start' => t_next_start.strftime('%-I:%M %p'),
          'end' => t_next_end.strftime('%-I:%M %p'),
          'start_full' => t_next_start.iso8601,
          'end_full' => t_next_end.iso8601,
          'date_time' => t_next_start.iso8601
        },
        {
          'summary' => 'Product Sync',
          'all_day' => false,
          'status' => 'confirmed',
          'calname' => 'Work Calendar',
          'start' => t_later_start.strftime('%-I:%M %p'),
          'end' => t_later_end.strftime('%-I:%M %p'),
          'start_full' => t_later_start.iso8601,
          'end_full' => t_later_end.iso8601,
          'date_time' => t_later_start.iso8601
        },
        {
          'summary' => 'Spring Break',
          'all_day' => true,
          'status' => 'confirmed',
          'calname' => 'Personal',
          'start' => now.strftime('%Y-%m-%d'),
          'end' => (now + 259_200).strftime('%Y-%m-%d'),
          'start_full' => now.strftime('%Y-%m-%d'),
          'end_full' => (now + 259_200).strftime('%Y-%m-%d'),
          'date_time' => now.strftime('%Y-%m-%d')
        }
      ],
      'time_format' => 'am/pm',
      'today_in_tz' => now.strftime('%Y-%m-%d')
    }
  end

  let(:custom_fields) do
    {
      'capitalize_text' => 'true',
      'show_all_day_events' => 'false',
      'demo_mode' => 'true'
    }
  end

  it_behaves_like 'a publishable recipe'

  context 'with demo mode enabled' do
    %w[full half_horizontal half_vertical quadrant].each do |view|
      it "renders the #{view} view without overflow or problems" do
        screen = trmnl.render(view:, custom_fields:)
        expect(screen).to have_text('TEAM STANDUP')
        expect(screen).to have_no_overflow
        expect(screen).to have_no_problems
      end
    end
  end

  context 'with connected calendar_source' do
    let(:connected_fields) do
      custom_fields.merge('demo_mode' => 'false')
    end
    let(:connected_variables) do
      { 'calendar_source' => sample_calendar }
    end

    %w[full half_horizontal half_vertical quadrant].each do |view|
      it "renders #{view} from merged calendar_source" do
        screen = trmnl.render(view:, variables: connected_variables, custom_fields: connected_fields)
        expect(screen).to have_text('TEAM STANDUP')
        expect(screen).to have_no_overflow
        expect(screen).to have_no_problems
      end
    end

    it 'preserves mixed case when capitalize_text is false' do
      screen = trmnl.render(
        view: 'full',
        variables: connected_variables,
        custom_fields: connected_fields.merge('capitalize_text' => 'false')
      )
      expect(screen).to have_text('Team Standup')
      expect(screen).to have_text('Design Review')
      expect(screen).to have_no_overflow
    end

    it 'shows all-day events section when show_all_day_events is true' do
      screen = trmnl.render(
        view: 'full',
        variables: connected_variables,
        custom_fields: connected_fields.merge('show_all_day_events' => 'true')
      )
      expect(screen).to have_text('ALL DAY EVENTS')
      expect(screen).to have_text('SPRING BREAK')
      expect(screen).to have_no_overflow
    end

    it 'renders unconfigured state when demo_mode is false and calendar_source is missing' do
      screen = trmnl.render(
        view: 'full',
        custom_fields: custom_fields.merge('demo_mode' => 'false')
      )
      expect(screen).to have_text('Calendar Connection Required')
      expect(screen).to have_no_overflow
    end
  end

  # Helper to build a calendar event hash relative to `now` (in seconds).
  def make_event(summary:, start_offset:, end_offset:, all_day: false, calname: 'Work Calendar', time_format: 'am/pm')
    if all_day
      s = now + start_offset
      e = now + end_offset
      {
        'summary' => summary,
        'all_day' => true,
        'status' => 'confirmed',
        'calname' => calname,
        'start' => s.strftime('%Y-%m-%d'),
        'end' => e.strftime('%Y-%m-%d'),
        'start_full' => s.strftime('%Y-%m-%d'),
        'end_full' => e.strftime('%Y-%m-%d'),
        'date_time' => s.strftime('%Y-%m-%d')
      }
    else
      s = now + start_offset
      e = now + end_offset
      fmt = time_format == 'am/pm' ? '%-I:%M %p' : '%H:%M'
      {
        'summary' => summary,
        'all_day' => false,
        'status' => 'confirmed',
        'calname' => calname,
        'start' => s.strftime(fmt),
        'end' => e.strftime(fmt),
        'start_full' => s.iso8601,
        'end_full' => e.iso8601,
        'date_time' => s.iso8601
      }
    end
  end

  def make_calendar(events, time_format: 'am/pm')
    {
      'events' => events,
      'time_format' => time_format,
      'today_in_tz' => now.strftime('%Y-%m-%d')
    }
  end

  context 'across devices and orientations' do
    %w[amazon_kindle_2024 og_png v2].each do |device|
      %w[landscape portrait].each do |orientation|
        %w[full half_horizontal half_vertical quadrant].each do |view|
          it "renders cleanly on #{device} (#{orientation}, #{view})" do
            screen = trmnl.render(
              view:,
              device:,
              orientation:,
              custom_fields:
            )
            expect(screen).to have_text('TEAM STANDUP')
            expect(screen).to have_no_cut_text
            expect(screen).to have_no_overflow
            expect(screen).to have_no_problems
          end
        end
      end
    end
  end

  context 'data variation scenarios' do
    let(:base_fields) { custom_fields.merge('demo_mode' => 'false') }

    let(:scenarios) do
      {
        'short_titles' => {
          calendar: make_calendar([
            make_event(summary: '1:1', start_offset: -900, end_offset: 1800),
            make_event(summary: 'Sync', start_offset: 3600, end_offset: 5400),
            make_event(summary: 'Gym', start_offset: 7200, end_offset: 10_800),
            make_event(summary: 'Call', start_offset: 14_400, end_offset: 16_200)
          ]),
          fields: base_fields,
          expected_text: '1:1'
        },
        'long_titles' => {
          calendar: make_calendar([
            make_event(
              summary: 'Quarterly Cross-Functional Architecture & Platform Roadmap Review With External Partners',
              start_offset: -1200,
              end_offset: 2400
            ),
            make_event(
              summary: 'Deep-Dive Technical Postmortem and Incident Prevention Planning Session',
              start_offset: 3600,
              end_offset: 7200
            ),
            make_event(
              summary: 'Annual Engineering Leadership Offsite Preparation & Budget Alignment',
              start_offset: 10_800,
              end_offset: 14_400
            ),
            make_event(
              summary: 'Customer Advisory Board Feedback Synthesis and Product Prioritization',
              start_offset: 18_000,
              end_offset: 21_600
            )
          ]),
          fields: base_fields,
          expected_text: 'QUARTERLY'
        },
        'no_upcoming_events' => {
          calendar: make_calendar([
            make_event(summary: 'Morning Standup', start_offset: -10_800, end_offset: -7200)
          ]),
          fields: base_fields,
          expected_text: 'FREE'
        },
        'free_now_upcoming' => {
          calendar: make_calendar([
            make_event(summary: 'Product Review', start_offset: 3600, end_offset: 7200),
            make_event(summary: 'Design Critique', start_offset: 10_800, end_offset: 14_400),
            make_event(summary: 'Sprint Retro', start_offset: 18_000, end_offset: 21_600)
          ]),
          fields: base_fields,
          expected_text: 'PRODUCT REVIEW'
        },
        'concurrent_events' => {
          calendar: make_calendar([
            make_event(summary: 'Architecture Review', start_offset: -1200, end_offset: 2400),
            make_event(summary: 'Hiring Debrief', start_offset: -600, end_offset: 1800),
            make_event(summary: 'Client Check-In', start_offset: 0, end_offset: 3600),
            make_event(summary: 'Release Triage', start_offset: 7200, end_offset: 10_800)
          ]),
          fields: base_fields,
          expected_text: 'ARCHITECTURE REVIEW'
        },
        'all_day_events' => {
          calendar: make_calendar([
            make_event(summary: 'Team Standup', start_offset: -1200, end_offset: 2400),
            make_event(summary: 'Design Review', start_offset: 3600, end_offset: 7200),
            make_event(summary: 'Spring Break', start_offset: 0, end_offset: 259_200, all_day: true, calname: 'Personal'),
            make_event(summary: 'Company All-Hands Day', start_offset: 86_400, end_offset: 172_800, all_day: true)
          ]),
          fields: base_fields.merge('show_all_day_events' => 'true'),
          expected_text: 'TEAM STANDUP'
        },
        'twenty_four_hour_future' => {
          calendar: make_calendar([
            make_event(summary: 'Deep Work Block', start_offset: 90_000, end_offset: 97_200, time_format: '24h'),
            make_event(summary: 'Dentist Appointment', start_offset: 176_400, end_offset: 180_000, time_format: '24h'),
            make_event(summary: 'Flight to Toronto', start_offset: 262_800, end_offset: 273_600, time_format: '24h')
          ], time_format: '24h'),
          fields: base_fields.merge('capitalize_text' => 'false'),
          expected_text: 'Deep Work Block'
        }
      }
    end

    %w[short_titles long_titles no_upcoming_events free_now_upcoming concurrent_events all_day_events twenty_four_hour_future].each do |scenario_name|
      %w[og_png og_bwry v2].each do |device|
        %w[landscape portrait].each do |orientation|
          %w[full half_horizontal half_vertical quadrant].each do |view|
            it "renders [#{scenario_name}] on #{device} (#{orientation}, #{view})" do
              cfg = scenarios.fetch(scenario_name)
              screen = trmnl.render(
                view:,
                device:,
                orientation:,
                variables: { 'calendar_source' => cfg[:calendar] },
                custom_fields: cfg[:fields]
              )
              expect(screen).to have_text(cfg[:expected_text])
              expect(screen).to have_no_cut_text
              expect(screen).to have_no_overflow
              expect(screen).to have_no_problems
            end
          end
        end
      end
    end
  end
end
