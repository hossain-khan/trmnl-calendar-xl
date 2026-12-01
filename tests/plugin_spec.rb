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
end
